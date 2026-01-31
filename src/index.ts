/**
 * Simple greeting function
 * This is a starter example - AI will help you build more!
 */
export function greet(name: string): string {
  if (!name || name.trim() === '') {
    throw new Error('Name cannot be empty');
  }
  return `Hello, ${name}!`;
}

/**
 * Main entry point
 */
function main() {
  console.log(greet('BuildX AI'));
  console.log('🚀 Common AI Context Example Project');
  console.log('✨ Ask your AI assistant to add features!');
}

// Run if this is the main module
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
