# Common AI Context - Example Project

This is a **live example project** demonstrating how to use [BuildX AI Common AI Context](https://github.com/builderx-ai/common-ai-context) in a real TypeScript project.

## Purpose

- 🧪 **Live Testing Ground**: Test and validate common AI contexts
- 📚 **Learning Resource**: See how contexts work in practice
- 🔄 **Continuous Improvement**: Grow and improve contexts based on real usage
- ✅ **Quality Validation**: Ensure contexts produce expected AI behavior

## What This Project Demonstrates

This example project shows:
- How to structure a project with AI contexts
- How AI assistants behave with BuildX AI contexts
- Real-world application of TDD, semantic commits, and quality standards
- Best practices for context-driven development

## Project Structure

```
.
├── .context/              # AI context files
│   └── AGENTS.md         # From common-ai-context repository
├── src/
│   └── index.ts          # Sample TypeScript code
├── tests/
│   └── index.test.ts     # Sample tests
├── package.json
├── tsconfig.json
└── README.md
```

## Setup

### 1. Clone and Install

```bash
git clone https://github.com/builderx-ai/common-ai-context-example
cd common-ai-context-example
npm install
```

### 2. Context is Already Set Up

The `.context/` directory contains AI contexts from the common-ai-context repository. When you work with AI assistants (Claude, Cursor, etc.), they will automatically follow these guidelines.

### 3. Try It Out

Ask your AI assistant to:

```
"Add a function to calculate fibonacci numbers with tests"
```

The AI will automatically:
- ✅ Write tests first (TDD)
- ✅ Implement the feature
- ✅ Create semantic commits
- ✅ Follow all BuildX AI standards

## Features to Try

Test the AI contexts by asking for:

1. **New Features**
   - "Add user authentication"
   - "Create a REST API endpoint"

2. **Bug Fixes**
   - "Fix the type error in index.ts"

3. **Refactoring**
   - "Refactor the code to use async/await"

4. **Documentation**
   - "Add JSDoc comments to all functions"

## Expected AI Behavior

With the BuildX AI contexts, the AI should:

- 🎯 Execute immediately without unnecessary confirmations
- 🧪 Follow TDD cycle (Red → Green → Refactor)
- 📝 Create semantic commits (`feat:`, `fix:`, `refactor:`, etc.)
- 🏗️ Apply KISS, YAGNI, DRY principles
- 📚 Keep documentation synchronized
- ✨ Maintain consistent code quality

## Development

```bash
# Build
npm run build

# Run tests
npm test

# Development mode
npm run dev
```

## Growing with Us

This project evolves alongside the common-ai-context repository:

1. **Test New Contexts**: Try new rules and guidelines here first
2. **Validate Changes**: Ensure contexts work as expected
3. **Share Learnings**: Document what works and what doesn't
4. **Iterate**: Improve contexts based on real-world usage

## Contributing

When you discover improvements:
1. Test them here first
2. Update common-ai-context repository
3. Document the change and why it helps

## Related Repositories

- [common-ai-context](https://github.com/builderx-ai/common-ai-context) - The context rules repository
- [context-manager](https://github.com/builderx-ai/context-manager) - The `ctx` CLI tool

## License

MIT
