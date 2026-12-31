// The little face that every animal shares. Eyes sit around (x, y).
export function face(x, y, s = 1, { asleep = false, ink = "#3b2a5c", blush = "#ff8fae" } = {}) {
  const eyes = asleep
    ? `<path d="M-19 0q6 6 12 0M7 0q6 6 12 0" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`
    : `<g class="eyes"><circle cx="-13" r="4.6" fill="${ink}"/><circle cx="13" r="4.6" fill="${ink}"/><circle cx="-11.4" cy="-1.7" r="1.6" fill="#fff"/><circle cx="14.6" cy="-1.7" r="1.6" fill="#fff"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-22" cy="8" rx="5.5" ry="3.6" fill="${blush}" opacity=".8"/><ellipse cx="22" cy="8" rx="5.5" ry="3.6" fill="${blush}" opacity=".8"/>${eyes}<path d="${asleep ? "M-3 8q3 3 6 0" : "M-6 5q6 8 12 0"}" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/></g>`;
}
