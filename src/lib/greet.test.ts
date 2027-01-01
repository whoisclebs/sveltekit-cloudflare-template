import { expect, test } from 'vitest'
import { greet } from './greet.ts'

test('greets a person or the world', () => {
  expect(greet('  Ada ')).toBe('Hello, Ada!')
  expect(greet(' ')).toBe('Hello, world!')
})
