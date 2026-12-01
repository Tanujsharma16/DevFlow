
# DevFlow — System Architecture

## 1. Overview

DevFlow is an AI-powered software engineering platform that helps developers manage projects, upload codebases, and understand their code using AI-powered question answering.

The system follows a modular microservices architecture. The API Gateway acts as the single entry point for frontend requests and routes them to the appropriate backend service.

## 2. Architecture Diagram

```mermaid
flowchart TD
    U[User] --> F[React Frontend]
    F --> G[API Gateway - Port 5000]

    G --> P[Project Service - Port 5001]
    G --> C[Codebase Processing Service - Port 5002]
    G --> A[AI / RAG Service - Port 5003]

    P --> M[(MongoDB)]

    C --> Z[ZIP Extraction]
    Z --> CH[Code Chunking and Metadata]
    CH --> A

    A --> Q[(Qdrant Vector Database)]
    A --> E[Embedding Model]
    A --> L[Gemini LLM]

    A --> G
    G --> F
    F --> U
```

## 3. Components

### React Frontend
- Provides the user interface and project dashboard.
- Communicates with the backend through the API Gateway.

### API Gateway
- Runs on port 5000.
- Provides a single entry point for backend APIs.
- Routes requests to the appropriate microservice.
- Handles CORS, security headers, request logging, rate limiting and proxy errors.

### Project Service
- Runs on port 5001.
- Manages project creation, retrieval and deletion.
- Stores project metadata in MongoDB.

### Codebase Processing Service
- Runs on port 5002.
- Accepts ZIP file uploads.
- Extracts source files, filters files and generates code chunks with metadata.

### AI / RAG Service
- Runs on port 5003.
- Generates embeddings and performs semantic code retrieval.
- Uses Qdrant for vector storage and Gemini for AI-generated answers.
- Returns answers with relevant source references.

## 4. API Gateway Routing

| Public Gateway Route | Target Service |
|---|---|
| `/api/projects/*` | Project Service — `localhost:5001` |
| `/api/codebase/*` | Codebase Service — `localhost:5002` |
| `/api/ai/*` | AI / RAG Service — `localhost:5003` |

## 5. Environment Configuration

Service URLs and server configuration are managed through environment variables.

- `PORT`
- `PROJECT_SERVICE_URL`
- `CODEBASE_SERVICE_URL`
- `AI_SERVICE_URL`
- `CORS_ORIGIN`

Refer to `backend/.env.example` for the configuration template.

## 6. Integration Status

This document describes the planned overall system architecture and the API Gateway implementation.

The Gateway routing and basic proxy behavior have been tested using mock services. Integration with the actual frontend and microservices will be verified when their implementations are available.
