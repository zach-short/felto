import { rawArt } from "../lib/art";

export function GET() {
  return new Response(rawArt("icons/chips/chip_red"), {
    headers: { "Content-Type": "image/svg+xml" },
  });
}
