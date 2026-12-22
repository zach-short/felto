export function heartsLabel(lives: number): string {
  return lives === 1 ? "1 heart" : `${lives} hearts`;
}
