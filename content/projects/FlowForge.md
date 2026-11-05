---
title: FlowForge
description: A C++ workflow automation engine exploring how industrial processes can be represented as connected workflows and executed through trigger, condition, and action nodes.
date: 2026-11-05
cover: /assets/flowforge.png
tags:
  - CPP
  - Workflow-Automation
  - Industrial-Automation
  - Systems-Programming
techStack:
  - C++
githubUrl: https://github.com/im-lunar/flowforge
liveUrl:
published: true
---

## Overview

FlowForge is an exploration of workflow automation for industrial processes. The project focuses on building an execution engine that can represent a process as a graph of connected nodes and determine how that workflow should run.

## Core Direction

The workflow model is designed around three fundamental node categories:

- **Trigger nodes** start a workflow when a defined event occurs.
- **Condition nodes** evaluate data and determine which execution path should be followed.
- **Action nodes** perform the operations associated with a workflow step.

## Current Focus

The repository contains the C++ engine foundation. The next development steps are to build out the execution context and workflow traversal logic, then connect concrete trigger, condition, and action node implementations.

## Links

- [Source code](https://github.com/im-lunar/flowforge)
