import { test } from 'node:test';
import assert from 'node:assert';
import { greet } from '../src/index.js';

test('greet returns proper greeting', () => {
  const result = greet('World');
  assert.strictEqual(result, 'Hello, World!');
});

test('greet handles different names', () => {
  assert.strictEqual(greet('Alice'), 'Hello, Alice!');
  assert.strictEqual(greet('Bob'), 'Hello, Bob!');
});

test('greet throws error for empty name', () => {
  assert.throws(() => greet(''), {
    name: 'Error',
    message: 'Name cannot be empty'
  });
});

test('greet throws error for whitespace-only name', () => {
  assert.throws(() => greet('   '), {
    name: 'Error',
    message: 'Name cannot be empty'
  });
});
