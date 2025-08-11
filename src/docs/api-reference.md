# API Reference

## Authentication

### POST /api/auth/login
- **Description**: Authenticates a user and returns a JWT token.
- **Request Body**:
  - `email` (string): The user's email.
  - `password` (string): The user's password.
- **Responses**:
  - `200 OK`: Returns a JSON object with a JWT token.
  - `401 Unauthorized`: Invalid credentials.

### POST /api/auth/register
- **Description**: Registers a new user.
- **Request Body**:
  - `name` (string): The new user's name.
  - `email` (string): The new user's email.
  - `password` (string): The new user's password.
- **Responses**:
  - `201 Created`: User registered successfully.
  - `400 Bad Request`: Validation failed.

## Properties

### GET /api/properties
- **Description**: Retrieves a list of properties.
- **Responses**:
  - `200 OK`: Returns an array of properties.

### POST /api/properties
- **Description**: Creates a new property.
- **Request Body**:
  - `address` (string): The property address.
  - `price` (number): The property price.
  - `realtor_id` (integer): The ID of the associated realtor.
  - `status` (string): The status of the property.
- **Responses**:
  - `201 Created`: Returns the created property object.
  - `400 Bad Request`: Validation failed.

### PUT /api/properties/{id}
- **Description**: Updates an existing property by ID.
- **Request Body**:
  - Fields in the same format as creation.
- **Responses**:
  - `200 OK`: Property updated successfully.
  - `404 Not Found`: Property not found.

### DELETE /api/properties/{id}
- **Description**: Deletes a property by ID.
- **Responses**:
  - `200 OK`: Property deleted successfully.
  - `404 Not Found`: Property not found.

## Leads

### GET /api/leads
- **Description**: Retrieves a list of leads.
- **Responses**:
  - `200 OK`: Returns an array of leads.

### POST /api/leads
- **Description**: Creates a new lead.
- **Request Body**:
  - `name` (string): The lead's name.
  - `contact_info` (string): The contact information for the lead.
  - `property_id` (integer): The associated property ID.
  - `status` (string): The lead's status.
- **Responses**:
  - `201 Created`: Lead created successfully.
  - `400 Bad Request`: Validation failed.

### PUT /api/leads/{id}
- **Description**: Updates an existing lead by ID.
- **Request Body**:
  - Fields in the same format as creation.
- **Responses**:
  - `200 OK`: Lead updated successfully.
  - `404 Not Found`: Lead not found.

### DELETE /api/leads/{id}
- **Description**: Deletes a lead by ID.
- **Responses**:
  - `200 OK`: Lead deleted successfully.
  - `404 Not Found`: Lead not found.
