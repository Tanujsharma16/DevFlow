
# DevFlow API Contracts

## API Gateway

Base URL: http://localhost:5000

## Project Service

### Create Project
POST /api/projects

Request:
{
  "name": "Sample Project",
  "description": "Project description"
}

### List Projects
GET /api/projects

### Get Project
GET /api/projects/:projectId

### Delete Project
DELETE /api/projects/:projectId

## Codebase Service

### Upload Codebase
POST /api/codebase/upload

Request:
- projectId
- ZIP file

## AI Service

### Ask Question
POST /api/ai/ask

Request:
{
  "projectId": "project-id",
  "question": "Explain the project architecture"
}

Response:
{
  "answer": "AI-generated response",
  "sources": []
}
