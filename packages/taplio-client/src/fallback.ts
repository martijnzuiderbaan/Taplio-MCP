export async function withFallback<T>(networkFn: () => Promise<T>, domFn: () => Promise<T>): Promise<{ mode: "network" | "dom"; value: T }> {
  try {
    return { mode: "network", value: await networkFn() };
  } catch {
    return { mode: "dom", value: await domFn() };
  }
}
