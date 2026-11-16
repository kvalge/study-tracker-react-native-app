/** Creates a simple unique ID from the current timestamp (enough for this app). */
export function generateId(): string {
  return Date.now().toString();
}
