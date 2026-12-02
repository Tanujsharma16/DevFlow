
## 3. Codebase Processing Service

Base Path: /api/codebase

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/codebase/upload | Upload project ZIP |
| GET | /api/codebase/:projectId/status | Get processing status |

### Upload Request

Content-Type: multipart/form-data

Fields:
- projectId: Project ID
- file: ZIP file

### Example AI Request

POST /api/ai/ask

{
  "projectId": "PROJECT_ID",
  "question": "Explain the authentication module"
}
