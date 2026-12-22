export function safely(effect: () => unknown): void {
  try {
    const result = effect();
    if (result instanceof Promise) result.catch(() => undefined);
  } catch {
    // Dropped on purpose: see above
  }
}

export function quietly(promise: Promise<unknown>): void {
  promise.catch(() => undefined);
}
