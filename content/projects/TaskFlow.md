---
title: TaskFlow
description: A full-stack project management application for organizing work across collaborative workspaces, with task assignments, invitations, and a drag-and-drop Kanban board.
date: 2026-11-04
cover: /assets/taskflow.png
tags:
  - Full-Stack-Development
  - Project-Management
  - Collaboration
  - Kanban
techStack:
  - React
  - TypeScript
  - Tailwind CSS
  - Node.js
  - Express
  - Prisma
  - PostgreSQL
  - Zod
  - JWT
githubUrl: https://github.com/im-lunar/TaskFlow
liveUrl: https://taskflow-lunar.vercel.app
published: true
---

## Overview

TaskFlow is a full-stack project management application inspired by tools like Trello. It lets users create workspaces, collaborate with other members, and organize work using a Kanban-style task board.

## Highlights

- User registration and login with password hashing and JWT-based authentication.
- Protected frontend routes and backend API endpoints.
- Workspaces with Owner and Member roles.
- Email-based workspace invitations, including accept and reject flows.
- Task management with status, priority, assignee, creator, and due date.
- Drag-and-drop task organization on a Kanban board.

## Architecture

The application is split into a React and TypeScript frontend and a Node.js/Express backend. Prisma provides database access to PostgreSQL, while Zod is used for request validation.

## Links

- [Source code](https://github.com/im-lunar/TaskFlow)
- [Live demo](https://taskflow-lunar.vercel.app)
