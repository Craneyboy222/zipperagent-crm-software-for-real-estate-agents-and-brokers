# API Endpoints Documentation

## Authentication

### POST /api/auth/login
- **Description**: Authenticate user and return a JWT token.
- **Request Body**:
  - `email`: User's email (string)
  - `password`: User's password (string)
- **Responses**:
  - `200`: Success, returns JWT token
  - `401`: Unauthorized, invalid credentials

### POST /api/auth/register
- **Description**: Register a new user.
- **Request Body**:
  - `name`: User's name (string)
  - `email`: User's email (string)
  - `password`: User's password (string)
- **Responses**:
  - `201`: User created
  - `400`: Bad request, validation error

## Properties

### GET /api/properties
- **Description**: Retrieve all properties.
- **Responses**:
  - `200`: List of properties

### POST /api/properties
- **Description**: Create a new property.
- **Request Body**:
  - `address`: Property address (string)
  - `price`: Property price (number)
  - `realtor_id`: Associated realtor ID (integer)
  - `status`: Property status (string)
- **Responses**:
  - `201`: Property created
  - `400`: Bad request

### PUT /api/properties/{id}
- **Description**: Update property by ID.
- **Request Body**:
  - Fields to update (same as create)
- **Responses**:
  - `200`: Property updated
  - `404`: Property not found

### DELETE /api/properties/{id}
- **Description**: Delete property by ID.
- **Responses**:
  - `200`: Property deleted
  - `404`: Property not found

## Leads

### GET /api/leads
- **Description**: Retrieve all leads.
- **Responses**:
  - `200`: List of leads

### POST /api/leads
- **Description**: Create a new lead.
- **Request Body**:
  - `name`: Lead's name (string)
  - `contact_info`: Contact information (string)
  - `property_id`: Associated property ID (integer)
  - `status`: Lead status (string)
- **Responses**:
  - `201`: Lead created
  - `400`: Bad request

### PUT /api/leads/{id}
- **Description**: Update lead by ID.
- **Request Body**:
  - Fields to update (same as create)
- **Responses**:
  - `200`: Lead updated
  - `404`: Lead not found

### DELETE /api/leads/{id}
- **Description**: Delete lead by ID.
- **Responses**:
  - `200`: Lead deleted
  - `404`: Lead not found
