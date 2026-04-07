import type { QueueSlot } from "./types.js";

export function nextFutureAvailableSlot(items: QueueSlot[], now = new Date()): QueueSlot | null {
  const candidates = items
    .filter((i) => i.isAvailable)
    .filter((i) => new Date(i.slotTime).getTime() > now.getTime())
    .sort((a, b) => new Date(a.slotTime).getTime() - new Date(b.slotTime).getTime());
  return candidates[0] ?? null;
}
