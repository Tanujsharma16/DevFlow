
# DevFlow API Contracts

## Base URL

http://localhost:5000

All APIs are accessed through the API Gateway.

## 1. Gateway Health

### GET /api/health

Response:
{
  "service": "DevFlow API Gateway",
  "status": "healthy",
  "timestamp": "ISO_DATE"
}

## 2. Project Service

Base Path: /api/projects

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/projects | Create a project |
| GET | /api/projects | Get all projects |
| GET | /api/projects/:projectId | Get project details |
| DELETE | /api/projects/:projectId | Delete a project |

Example Create Project Request:

{
  "name": "DevFlow",
  "description": "AI-powered software engineering platform"
}

## 3. Codebase Processing Service

Base Path: /api/codebase

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/codebase/:projectId/upload | Upload project ZIP |
| GET | /api/codebase/:projectId/status | Get processing status |

Upload:
- Content-Type: multipart/form-data
- Field name: file
- File format: ZIP

## 4. AI / RAG Service

Base Path: /api/ai

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/ai/ask | Ask questions about uploaded code |

Example Request:

{
  "projectId": "PROJECT_ID",
  "question": "Explain the authentication module"
}

Example Response:

{
  "success": true,
  "answer": "The authentication module...",
  "sources": []
}

## 5. Common Error Response

{
  "success": false,
  "message": "Error description",
  "timestamp": "ISO_DATE"
}

## 6. Gateway Service Mapping

| Public Gateway Path | Internal Service |
|---|---|
| /api/projects/* | Project Service - Port 5001 |
| /api/codebase/* | Codebase Service - Port 5002 |
| /api/ai/* | AI Service - Port 5003 |

## Notes

- All requests pass through the API Gateway.
- The Project Service owns project data and MongoDB.
- The Codebase Service handles ZIP uploads and code processing.
- The AI Service handles embeddings, retrieval and AI responses.
- Endpoint contracts are the initial integration specification and must remain synchronized with the implemented services.
