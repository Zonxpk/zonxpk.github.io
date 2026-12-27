// The mango bag and the logo, drawn once for every page.
const ART = {
  logo: '<svg width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#D62327"/><path d="M6 13h12M8 9h8M10 17h4" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/></svg>',
  bag: '<path d="M-46-62h92l6 126q-52 10-104 0z" fill="#F7A823"/><path d="M-46-62h92l1 18h-94z" fill="#D88A0C"/><ellipse cy="16" rx="29" ry="23" fill="#fff"/><path d="M-15 20c-3-18 14-24 26-13 8 9-1 21-11 20-7 0-13-2-15-7z" fill="#F7A823"/><path d="M8 3c4-8 11-8 14-7-2 6-7 9-14 7z" fill="#5FA543"/>',
};
document.querySelector('.name').insertAdjacentHTML('afterbegin', ART.logo);
document.querySelectorAll('[data-bag]').forEach(e => { e.innerHTML = `<svg viewBox="-56 -66 112 140" aria-hidden="true">${ART.bag}</svg>`; });
