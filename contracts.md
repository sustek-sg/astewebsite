# API Contracts — Asterisk Computer Website

## Endpoint: POST /api/enquiries

### Purpose
Receive contact form submissions, store in MongoDB, and sync to HubSpot CRM (Contact + Deal).

### Request Body
```json
{
  "name": "string (required)",
  "email": "string (required)",
  "message": "string (optional)",
  "selected_path": "string (required) — one of: 'I Run a Nursing Home', 'I Want AI for My SME', 'I Need ERP/CRM', 'I Want Better Reporting'"
}
```

### Response (201)
```json
{
  "id": "string (MongoDB ID)",
  "name": "string",
  "email": "string",
  "message": "string | null",
  "selected_path": "string",
  "hubspot_contact_id": "string | null",
  "hubspot_deal_id": "string | null",
  "created_at": "datetime"
}
```

### Backend Flow
1. Validate input
2. Save enquiry to MongoDB `enquiries` collection
3. Split name into firstname/lastname
4. Create HubSpot Contact (POST /crm/v3/objects/contacts)
5. Create HubSpot Deal with dealname based on selected_path (POST /crm/v3/objects/deals)
6. Associate Contact with Deal (PUT /crm/v3/objects/contacts/{id}/associations/deals/{id}/3)
7. Update MongoDB record with HubSpot IDs
8. Return response

### Frontend Integration
- Remove mock submission in CTABlock.jsx
- POST to `${BACKEND_URL}/api/enquiries` with JSON body
- Show success/error toast based on response

### Mocked Data to Remove
- `mock.js` content data stays (static site content)
- Only CTABlock form submission mock is replaced with real API call
