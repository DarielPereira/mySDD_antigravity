/**
 * Minimal starter module for the TypeScript web workspace.
 */
export function formatGreeting(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) {
    throw new Error("name must not be empty");
  }
  return `Hello, ${cleaned}!`;
}
