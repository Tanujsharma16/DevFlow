# DevFlow

AI-powered software engineering platform for project management, codebase understanding, documentation, bug identification, and development task planning.

## Project Overview

DevFlow combines software development workflows with AI-assisted code analysis and Retrieval-Augmented Generation (RAG).

The platform is designed using a microservices architecture with independent backend services communicating through REST APIs.

## Core Features

- Project management
- Source code and document upload
- Codebase analysis
- RAG-based code understanding
- AI-assisted documentation
- Bug identification
- Development task planning

## Technology Stack

- Frontend: React.js, Redux Toolkit
- Backend: Node.js, Express.js
- Database: MongoDB
- Vector Database: Qdrant
- AI: LangChain, LangGraph, Gemini
- Messaging: RabbitMQ
- Cache: Redis
- Containerization: Docker, Docker Compose

## Team

DevFlow is developed collaboratively by a team of five members.

## Project Status

Initial development and architecture setup.

## Repository Structure

```text
DevFlow/
├── frontend/
├── services/
│   ├── gateway/
│   ├── project-service/
│   ├── codebase-service/
│   └── ai-service/
├── docs/
└── docker-compose.yml
```

## Development Workflow

All team members work on separate feature branches.

Changes are submitted through pull requests and reviewed before merging into the main branch.
