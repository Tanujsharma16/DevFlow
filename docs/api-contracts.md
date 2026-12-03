
# DevFlow API Contracts

## 1. API Gateway

Base URL: `http://localhost:5000`

Health Check:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Check Gateway health |

## 2. Project Service

Base Path: `/api/projects`

Gateway forwards all requests under `/api/projects` to the Project Service.

### Update Project
PATCH /api/projects/:projectId

Request:
{
  "name": "DevFlow Updated",
  "description": "Updated project description"
}

Response:
{
  "success": true,
  "message": "Project updated successfully",
  "data": {
    "_id": "project-id",
    "name": "DevFlow Updated",
    "description": "Updated project description"
  }
}

### Delete Project
DELETE /api/projects/:projectId

Service URL: `http://localhost:5001`

> Project Service endpoints are not included in the reviewed ZIP. Add individual endpoint details when its API routes are available.

## 3. Codebase Processing Service

Base Path: `/api/codebase`

Service URL: `http://localhost:5002`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/codebase/upload | Upload and process project ZIP |

### Upload Request

Content-Type: `multipart/form-data`

| Field | Description |
|---|---|
| projectId | Project ID |
| file | ZIP file |

### Successful Response

Returns success status, project ID, filename, processing status, extracted file count and processing results.

## 4. AI Service

Base Path: `/api/ai`

Service URL: `http://localhost:5003`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/ai/ask | Ask questions about the codebase |

### Request Body

Content-Type: `application/json`

```json
{
  "projectId": "PROJECT_ID",
  "question": "Explain the authentication module"
}
```

## 5. Gateway Error Responses

| Status Code | Meaning |
|---|---|
| 400 | Bad Request |
| 404 | API route not found |
| 413 | Uploaded file too large (Codebase Service) |
| 502 | Downstream service unavailable |
| 504 | Gateway timeout, if configured |

## 6. Environment Configuration

```env
PORT=5000
PROJECT_SERVICE_URL=http://localhost:5001
CODEBASE_SERVICE_URL=http://localhost:5002
AI_SERVICE_URL=http://localhost:5003
CORS_ORIGIN=http://localhost:5173
```

## 7. Gateway Routing

- `/api/projects/*` → Project Service
- `/api/codebase/*` → Codebase Service
- `/api/ai/*` → AI Service
