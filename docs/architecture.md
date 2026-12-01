
# DevFlow - System Architecture

## Architecture Diagram

```mermaid
flowchart TD
    U[User] --> F[React Frontend]

    F --> G[API Gateway - Express :5000]

    G --> P[Project Service :5001]
    G --> C[Codebase Processing Service :5002]
    G --> A[AI / RAG Service :5003]

    P --> DB[(MongoDB)]

    C --> E[ZIP Extraction and Code Chunking]
    E --> A

    A --> Q[(Qdrant Vector Database)]
    A --> EM[Embedding Model]
    A --> L[Gemini LLM]

    A --> G
    G --> F
    F --> U
```

## Component Responsibilities

### 1. React Frontend
- User dashboard
- Project management interface
- Codebase upload interface
- AI question and answer interface

### 2. API Gateway
- Central entry point for API requests
- Routes requests to appropriate services
- CORS and security headers
- Rate limiting
- Request logging and error handling

### 3. Project Service
- Create, retrieve and delete projects
- Manage project metadata
- Store project information in MongoDB

### 4. Codebase Processing Service
- Accept ZIP uploads
- Extract source files
- Filter unnecessary files
- Split source code into chunks

### 5. AI / RAG Service
- Generate embeddings
- Retrieve relevant code chunks
- Search Qdrant
- Generate answers using Gemini
- Return source references

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Backend | Node.js, Express.js |
| Gateway | Express, HTTP Proxy Middleware |
| Database | MongoDB |
| Vector Database | Qdrant |
| AI Model | Gemini |
| Embeddings | Embedding Model |
