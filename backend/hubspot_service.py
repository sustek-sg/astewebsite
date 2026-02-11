import httpx
import logging
import os
from typing import Optional, Dict, Any

logger = logging.getLogger(__name__)

HUBSPOT_API_URL = "https://api.hubapi.com/crm/v3"


class HubSpotAPIError(Exception):
    def __init__(self, status_code: int, message: str, response_body: Optional[Dict] = None):
        self.status_code = status_code
        self.message = message
        self.response_body = response_body
        super().__init__(self.message)


class HubSpotService:
    def __init__(self):
        self.access_token = os.environ.get("HUBSPOT_ACCESS_TOKEN", "")
        self.base_url = HUBSPOT_API_URL

    def _get_headers(self) -> Dict[str, str]:
        return {
            "Authorization": f"Bearer {self.access_token}",
            "Content-Type": "application/json",
        }

    async def _make_request(
        self, method: str, endpoint: str, data: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        url = f"{self.base_url}{endpoint}"
        headers = self._get_headers()

        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.request(
                method=method, url=url, headers=headers, json=data
            )

            logger.info(f"HubSpot {method} {endpoint}: {response.status_code}")

            if response.status_code == 409:
                error_data = response.json()
                logger.warning(f"HubSpot conflict: {error_data}")
                raise HubSpotAPIError(
                    status_code=409,
                    message=error_data.get("message", "Resource conflict"),
                    response_body=error_data,
                )

            if response.status_code >= 400:
                try:
                    error_data = response.json()
                except Exception:
                    error_data = {"raw": response.text}
                logger.error(f"HubSpot API error {response.status_code}: {error_data}")
                raise HubSpotAPIError(
                    status_code=response.status_code,
                    message=error_data.get("message", f"API error {response.status_code}"),
                    response_body=error_data,
                )

            return response.json()

    async def create_contact(
        self,
        firstname: str,
        lastname: str,
        email: str,
        message: Optional[str] = None,
    ) -> Dict[str, Any]:
        properties = {
            "firstname": firstname,
            "lastname": lastname,
            "email": email,
        }
        if message:
            properties["message"] = message

        body = {"properties": properties}
        logger.info(f"Creating HubSpot contact: {email}")
        return await self._make_request("POST", "/objects/contacts", body)

    async def create_deal(
        self,
        dealname: str,
        dealstage: str = "appointmentscheduled",
        pipeline: str = "default",
    ) -> Dict[str, Any]:
        properties = {
            "dealname": dealname,
            "dealstage": dealstage,
            "pipeline": pipeline,
        }
        body = {"properties": properties}
        logger.info(f"Creating HubSpot deal: {dealname}")
        return await self._make_request("POST", "/objects/deals", body)

    async def associate_contact_with_deal(
        self, contact_id: str, deal_id: str
    ) -> Dict[str, Any]:
        endpoint = f"/objects/contacts/{contact_id}/associations/deals/{deal_id}/3"
        logger.info(f"Associating contact {contact_id} with deal {deal_id}")
        return await self._make_request("PUT", endpoint, {})

    async def create_contact_and_deal(
        self,
        firstname: str,
        lastname: str,
        email: str,
        selected_path: str,
        message: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Full workflow: Create contact, create deal, associate them.
        Returns dict with hubspot_contact_id and hubspot_deal_id.
        """
        result = {"hubspot_contact_id": None, "hubspot_deal_id": None}

        try:
            # 1. Create contact
            contact_resp = await self.create_contact(
                firstname=firstname,
                lastname=lastname,
                email=email,
                message=message,
            )
            contact_id = contact_resp["id"]
            result["hubspot_contact_id"] = contact_id
            logger.info(f"HubSpot contact created: {contact_id}")
        except HubSpotAPIError as e:
            if e.status_code == 409:
                logger.warning(f"Contact already exists for {email}, skipping contact creation")
                # Try to extract existing ID from conflict response
                if e.response_body and "message" in e.response_body:
                    msg = e.response_body["message"]
                    # HubSpot returns existing ID in conflict message
                    if "Existing ID:" in msg:
                        existing_id = msg.split("Existing ID:")[1].strip().split()[0]
                        result["hubspot_contact_id"] = existing_id
                        contact_id = existing_id
                    else:
                        logger.error(f"Could not extract existing contact ID from: {msg}")
                        return result
                else:
                    return result
            else:
                logger.error(f"Failed to create contact: {e.message}")
                return result

        try:
            # 2. Create deal
            dealname = f"Asterisk Enquiry - {selected_path} - {firstname} {lastname}"
            deal_resp = await self.create_deal(dealname=dealname)
            deal_id = deal_resp["id"]
            result["hubspot_deal_id"] = deal_id
            logger.info(f"HubSpot deal created: {deal_id}")
        except HubSpotAPIError as e:
            logger.error(f"Failed to create deal: {e.message}")
            return result

        try:
            # 3. Associate contact with deal
            await self.associate_contact_with_deal(contact_id, deal_id)
            logger.info(f"Associated contact {contact_id} with deal {deal_id}")
        except HubSpotAPIError as e:
            logger.error(f"Failed to associate contact with deal: {e.message}")

        return result
