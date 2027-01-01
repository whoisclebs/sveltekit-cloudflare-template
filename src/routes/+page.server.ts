import { greet } from '../lib/greet.ts'

// Runs in the Worker. Read bindings such as D1 or KV from `platform.env`.
export function load({ url }: { url: URL }) {
  return { greeting: greet(url.searchParams.get('name') ?? '') }
}
