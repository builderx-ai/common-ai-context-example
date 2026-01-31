# Example Project Context

This project demonstrates the usage of BuildX AI common AI contexts.

## Context Source

The AI context rules in this project come from:
- **Repository**: [common-ai-context](https://github.com/builderx-ai/common-ai-context)
- **File**: `.context/AGENTS.md` (copied from common-ai-context/contexts/AGENTS.md)

## How It Works

1. AI assistants (Claude, Cursor, etc.) read files in `.context/` directory
2. They follow the rules and guidelines defined in these files
3. This ensures consistent, high-quality AI-assisted development

## Expected Behavior

With the BuildX AI contexts active, AI assistants will:

- Execute tasks autonomously with minimal confirmations
- Follow TDD (Test-Driven Development) cycle
- Use semantic commit messages
- Apply KISS, YAGNI, DRY principles
- Maintain documentation synchronization
- Handle errors gracefully

## Try It!

Ask your AI assistant to add features, fix bugs, or refactor code. Watch how it follows the contexts automatically.

Examples:
- "Add a math utility module with add and multiply functions"
- "Refactor the greet function to support multiple languages"
- "Add input validation tests for edge cases"
