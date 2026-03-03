# Software Archaeology: n8n

## What This Project Is
This is a **fork of n8n** (open-source workflow automation tool). Contains custom workflows and internal automation configurations for Grand Kru.

## Tech Stack
- **Base**: n8n (Node.js/TypeScript) - see AGENTS.md for full details
- **Frontend**: Vue 3 + TypeScript + Vite + Pinia
- **Backend**: Node.js + TypeScript + Express
- **Database**: PostgreSQL/SQLite/MySQL via TypeORM
- **Deployment**: Docker
- **Testing**: Jest (unit), Playwright (E2E)

## Current State
- **Phase**: Internal Tool
- **Last Activity**: November 2025
- **Has Workflows**: Yes

## What's Been Done
- Fork of main n8n repository
- Custom workflows for business automation
- Docker configuration for self-hosting
- GitHub Actions integration
- AGENTS.md with full development guidelines

## What Needs to Be Done
- Document what custom workflows exist
- Review and update workflows as needed
- Ensure secrets are properly managed

## How to Proceed
- Check workflow files in the n8n interface or exports
- Document all custom nodes/workflows
- Review security of stored credentials
- See AGENTS.md for development commands and patterns

## Key Files
- `AGENTS.md` - Full development guide
- `.dockerignore`, `Dockerfile` - Container setup
- `.nvmrc` - Node version (v20)
- `.github/` - GitHub Actions
- `packages/cli` - Backend code
- `packages/editor-ui` - Frontend code

## Architecture
This is a monorepo managed by pnpm workspaces with Turbo build orchestration. Key packages:
- `packages/cli` - Express server, REST API
- `packages/editor-ui` - Vue 3 frontend
- `packages/nodes-base` - Built-in nodes
- `packages/@n8n/nodes-langchain` - AI/LangChain nodes
