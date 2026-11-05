---
title: LiveRoom
description: A real-time room-based chat server built with TypeScript and WebSockets, supporting room membership, message broadcasting, and message upvotes.
date: 2026-11-05
cover: /assets/liveroom.png
tags:
  - Real-Time-Communication
  - WebSockets
  - Backend
  - TypeScript
techStack:
  - TypeScript
  - Node.js
  - WebSocket
  - Zod
githubUrl: https://github.com/im-lunar/LiveRoom
liveUrl:
published: true
---

## Overview

LiveRoom is a real-time, room-based chat project. Its server accepts WebSocket connections, lets users join rooms, and handles chat messages through typed message events.

## Highlights

- WebSocket server built on Node.js.
- Room membership management.
- Message handling for joining rooms and sending messages.
- Broadcasts new messages to connected room participants.
- In-memory chat storage.
- Message upvote handling.

## Implementation

The server uses TypeScript and the `websocket` package for persistent connections. Message types are separated into incoming and outgoing events, while user and chat state are managed by dedicated classes.

## Links

- [Source code](https://github.com/im-lunar/LiveRoom)
