import { vi } from "vitest";

vi.mock("@/config/dials", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/config/dials")>();
  return { DIALS: { ...original.DIALS, devUnlimitedLives: false } };
});
