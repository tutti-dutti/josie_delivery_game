/** GoGoBucks mark: a G plus a vertical line through the middle. */
export const GOGO = "G\u20D2";

export function gogo(amount: number) {
  return `${GOGO}${amount}`;
}
