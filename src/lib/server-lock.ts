// Serializes a learner's mutations in one Node process. PostgreSQL trades also
// use a row lock and transaction. Local JSON is intended for a single-process demo.
const state = globalThis as typeof globalThis & { finveraMutations?: Map<string, Promise<unknown>> };
const pending = state.finveraMutations ??= new Map();

export async function withUserLock<T>(userId: string, action: () => Promise<T>): Promise<T> {
  const previous = pending.get(userId) || Promise.resolve();
  const next = previous.catch(() => {}).then(action);
  pending.set(userId, next);
  try { return await next; }
  finally { if (pending.get(userId) === next) pending.delete(userId); }
}
