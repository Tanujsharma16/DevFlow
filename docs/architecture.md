
# DevFlow System Architecture

## Overview

DevFlow follows a microservices-based architecture.

The frontend communicates with the API Gateway, which routes requests to independent backend services.

## Services

### API Gateway
- Main entry point
- Request routing
- Authentication handling

### Project Service
- Project creation and management
- Project metadata storage
- MongoDB integration

### Codebase Service
- Source code upload
- ZIP extraction
- File processing
- Code chunk preparation

### AI Service
- Embedding generation
- Semantic retrieval
- RAG-based question answering
- AI response generation

## Data Flow

1. User creates a project.
2. Project Service stores project information.
3. User uploads a source code archive.
4. Codebase Service extracts and processes files.
5. AI Service generates embeddings and stores them in Qdrant.
6. User asks a question about the codebase.
7. Relevant code chunks are retrieved.
8. The AI model generates a context-aware response.

## Planned Infrastructure

- MongoDB for application data
- Qdrant for vector search
- RabbitMQ for asynchronous communication
- Redis for caching
- Docker for containerization
