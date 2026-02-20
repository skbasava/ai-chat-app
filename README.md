# AI Chat Application

A production-ready AI chat application built with Next.js 14, shadcn/ui, Tailwind CSS, Zustand, and WebSocket support for local RAG systems.

## Features

- ChatGPT-like interface with collapsible sidebar
- Streaming token-by-token responses via WebSockets
- Markdown rendering with syntax highlighting
- Multiple AI model support
- Dark/light theme toggle
- Responsive design
- Rate limiting
- Optional PostgreSQL database with Prisma

## Getting Started

1. Install dependencies: `npm install`
2. Copy `.env.local` and fill in your API keys and WebSocket URL
3. Run database migrations: `npx prisma migrate dev`
4. Start the server: `npm run dev`

## Docker

```bash
docker-compose up
