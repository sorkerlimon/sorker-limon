export const logoShield = "M16 1.5 30.3 9 30.3 21 16 30.7 1.7 21 1.7 9Z";
export const logoLetter = "M7.5 23.4 7.5 9.4 13.4 17.6 19.2 9.4 19.2 23.4 26.5 23.4";
export const logoTick = "M26.5 23.4 26.5 17.7";

export function logoSvgMarkup() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"><path d="${logoShield}" stroke="rgba(255,255,255,0.15)" stroke-width="0.75" stroke-linejoin="round"/><path d="${logoLetter} ${logoTick.replace("M", "")}" stroke="#ff7a58" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
