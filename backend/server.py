from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from hubspot_service import HubSpotService


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# ----- Enquiry Models -----

class EnquiryCreate(BaseModel):
    name: str = Field(..., min_length=1)
    email: str = Field(..., min_length=1)
    message: Optional[str] = None
    selected_path: str = Field(..., min_length=1)


class EnquiryResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str
    name: str
    email: str
    message: Optional[str] = None
    selected_path: str
    hubspot_contact_id: Optional[str] = None
    hubspot_deal_id: Optional[str] = None
    created_at: datetime

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# ----- Enquiry Endpoints -----

hubspot = HubSpotService()


@api_router.post("/enquiries", response_model=EnquiryResponse, status_code=201)
async def create_enquiry(data: EnquiryCreate):
    """
    Receive contact form submission, store in MongoDB, sync to HubSpot (Contact + Deal).
    """
    # Split name into first/last
    name_parts = data.name.strip().split(" ", 1)
    firstname = name_parts[0]
    lastname = name_parts[1] if len(name_parts) > 1 else ""

    # Build enquiry document
    enquiry_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc)

    doc = {
        "id": enquiry_id,
        "name": data.name,
        "email": data.email,
        "message": data.message,
        "selected_path": data.selected_path,
        "hubspot_contact_id": None,
        "hubspot_deal_id": None,
        "created_at": now.isoformat(),
    }

    # Save to MongoDB first
    await db.enquiries.insert_one(doc)
    logger.info(f"Enquiry saved to MongoDB: {enquiry_id}")

    # Sync to HubSpot (non-blocking — don't fail the request if HubSpot errors)
    try:
        hs_result = await hubspot.create_contact_and_deal(
            firstname=firstname,
            lastname=lastname,
            email=data.email,
            selected_path=data.selected_path,
            message=data.message,
        )

        # Update MongoDB with HubSpot IDs
        update_fields = {}
        if hs_result.get("hubspot_contact_id"):
            update_fields["hubspot_contact_id"] = hs_result["hubspot_contact_id"]
            doc["hubspot_contact_id"] = hs_result["hubspot_contact_id"]
        if hs_result.get("hubspot_deal_id"):
            update_fields["hubspot_deal_id"] = hs_result["hubspot_deal_id"]
            doc["hubspot_deal_id"] = hs_result["hubspot_deal_id"]

        if update_fields:
            await db.enquiries.update_one(
                {"id": enquiry_id}, {"$set": update_fields}
            )
            logger.info(f"HubSpot IDs updated for enquiry {enquiry_id}")

    except Exception as e:
        logger.error(f"HubSpot sync failed for enquiry {enquiry_id}: {e}")
        # Don't fail the request — the enquiry is still saved in MongoDB

    # Return response
    doc["created_at"] = now
    return EnquiryResponse(**doc)


@api_router.get("/enquiries", response_model=List[EnquiryResponse])
async def get_enquiries():
    """List all enquiries."""
    enquiries = await db.enquiries.find({}, {"_id": 0}).to_list(1000)
    for e in enquiries:
        if isinstance(e.get("created_at"), str):
            e["created_at"] = datetime.fromisoformat(e["created_at"])
    return enquiries

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()