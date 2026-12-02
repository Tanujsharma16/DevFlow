
# DevFlow

**AI-Powered Software Engineering Platform**

DevFlow is a collaborative software engineering platform designed to help developers manage projects, upload codebases, and understand their code through AI-powered question answering.

## Features

- Project creation and management
- Codebase ZIP upload and processing
- Source-code chunking and metadata extraction
- AI-powered codebase question answering
- Semantic search using Retrieval-Augmented Generation (RAG)
- Centralized API Gateway for backend services

## System Architecture

The platform follows a microservices architecture.

| Component | Port | Responsibility |
|---|---:|---|
| React Frontend | 3000 / 5173 | User interface |
| API Gateway | 5000 | Request routing and security |
| Project Service | 5001 | Project management |
| Codebase Service | 5002 | Codebase upload and processing |
| AI / RAG Service | 5003 | Semantic retrieval and AI answers |

See [Architecture Documentation](docs/architecture.md) for details.

See [API Contracts](docs/api-contracts.md) for API specifications.

## Backend Setup

### Prerequisites

- Node.js
- npm

### Installation

```bash
cd backend
npm install
```

### Environment Configuration

Create a `.env` file inside the `backend` directory using `.env.example` as the template.

Configure the following variables:

```env
PORT=5000
PROJECT_SERVICE_URL=http://localhost:5001
CODEBASE_SERVICE_URL=http://localhost:5002
AI_SERVICE_URL=http://localhost:5003
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
```

### Start API Gateway

```bash
npm start
```

Gateway runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

## API Gateway Routes

| Method / Route | Destination |
|---|---|
| `/api/health` | Gateway health check |
| `/api/projects/*` | Project Service |
| `/api/codebase/*` | Codebase Processing Service |
| `/api/ai/*` | AI / RAG Service |

## Project Structure

```text
DevFlow/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── docs/
│   ├── architecture.md
│   └── api-contracts.md
├── .gitignore
└── README.md
```

## Team Responsibilities

- **Tanuj Sharma:** Architecture, API Gateway and Integration
- **Teesha Kulshrestha:** React Frontend
- **Shreshth Gupta:** Project Service and MongoDB
- **Shruti Pandey:** Codebase Processing Service
- **Sumit Shukla:** AI and RAG Service

## Project Status

The API Gateway foundation, routing, middleware, configuration template, and initial documentation have been implemented. Integration with the actual frontend and microservices will be completed as those modules become available.
