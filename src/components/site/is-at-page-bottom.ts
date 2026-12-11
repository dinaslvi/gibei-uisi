export const BOTTOM_SCROLL_TOLERANCE_PX = 2;
export const SCROLL_PADDING_TOLERANCE_PX = 2;

export function isAtPageBottom(
  scrollY: number,
  viewportHeight: number,
  scrollHeight: number,
  tolerance = BOTTOM_SCROLL_TOLERANCE_PX,
): boolean {
  return scrollY + viewportHeight >= scrollHeight - tolerance;
}
