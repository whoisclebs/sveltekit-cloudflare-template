/** Returns a greeting for `name`, without the spaces around it. */
export function greet(name: string): string {
  return `Hello, ${name.trim() || 'world'}!`
}
