/* Drawings for the filters that have no photo yet, and the see-through car */
window.ART = (() => {
  const wrap = (b, v = '0 0 240 180') => `<svg viewBox="${v}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${b}</svg>`;
  const can = (body, top, extra) => wrap(`
    <ellipse cx="120" cy="164" rx="66" ry="9" fill="#0002"/>
    <rect x="66" y="34" width="108" height="118" rx="12" fill="${body}"/>
    <rect x="78" y="34" width="16" height="118" fill="#fff" opacity=".28"/>
    <rect x="150" y="34" width="24" height="118" rx="10" fill="#000" opacity=".16"/>
    <rect x="66" y="70" width="108" height="44" fill="#fff"/><text x="120" y="98" text-anchor="middle" font-family="Cairo,Tahoma" font-weight="800" font-size="19" fill="#001D3E">${top}</text>
    <ellipse cx="120" cy="34" rx="54" ry="14" fill="#B9C2CC"/><ellipse cx="120" cy="34" rx="42" ry="10" fill="#2A3440"/><ellipse cx="120" cy="34" rx="16" ry="5" fill="#B9C2CC"/><ellipse cx="120" cy="34" rx="10" ry="3" fill="#0B1420"/>${extra || ''}`);
  const pleats = (x, y, w, h, c) => { let s = ''; for (let i = 0; i < w; i += 7) s += `<rect x="${x + i}" y="${y}" width="3.4" height="${h}" fill="${c}"/>`; return s; };
  return {
    oilcan: can('#22548F', 'زيت'),
    dcan: can('#C7842B', 'جاز', '<rect x="110" y="150" width="20" height="12" rx="3" fill="#2A3440"/><rect x="102" y="160" width="36" height="7" rx="3" fill="#2A3440"/><path d="M160 158q9 11 0 15q-9-4 0-15" fill="#3D9BE0"/>'),
    dcart: wrap(`<ellipse cx="120" cy="164" rx="50" ry="8" fill="#0002"/><rect x="78" y="32" width="84" height="122" fill="#F0E2BC"/>${pleats(80, 32, 82, 122, '#C9B27A')}<rect x="72" y="22" width="96" height="16" rx="5" fill="#3A4654"/><rect x="72" y="146" width="96" height="16" rx="5" fill="#3A4654"/><ellipse cx="120" cy="22" rx="20" ry="6" fill="#0B1420"/>`),
    petrol: wrap(`<ellipse cx="120" cy="140" rx="84" ry="8" fill="#0002"/><rect x="14" y="80" width="46" height="14" rx="5" fill="#8C98A6"/><rect x="180" y="80" width="46" height="14" rx="5" fill="#8C98A6"/><rect x="54" y="50" width="132" height="74" rx="20" fill="#DDE3EA"/><rect x="54" y="58" width="132" height="14" fill="#fff"/><rect x="54" y="106" width="132" height="12" fill="#000" opacity=".12"/><path d="M88 88h54m0 0l-12-9m12 9l-12 9" stroke="#F2701D" stroke-width="6" fill="none" stroke-linecap="round"/>`),
    car: (mark) => wrap(`
      <ellipse cx="210" cy="188" rx="186" ry="9" fill="#0003"/>
      <path d="M20 150q-6-34 30-42l62-10 44-42q10-9 26-9h92q20 0 34 14l36 36 44 10q18 5 18 24v19q0 10-12 10H34q-12 0-14-10z" fill="#E9EEF4" stroke="#8FA3BA" stroke-width="3"/>
      <path d="M128 98l36-33q6-5 14-5h34v38zM222 60h50q12 0 20 9l27 29h-97z" fill="#A9C8E6"/>
      <path d="M217 60v96M126 100v50q0 6 6 6" stroke="#8FA3BA" stroke-width="2" fill="none"/>
      <rect x="54" y="112" width="58" height="36" rx="5" fill="#5B6B7E"/><path d="M62 112v-6h12v6m8 0v-6h12v6" stroke="#5B6B7E" stroke-width="6"/>
      <path d="M296 146h62v14h-62z" fill="#7C8CA0"/><path d="M296 156H120" stroke="#7C8CA0" stroke-width="4"/>
      <path d="M134 104q14-6 18 10l-4 20" stroke="#5B6B7E" stroke-width="5" fill="none"/>
      <g fill="#1B2733"><circle cx="92" cy="164" r="26"/><circle cx="326" cy="164" r="26"/></g><g fill="#C9D3DE"><circle cx="92" cy="164" r="13"/><circle cx="326" cy="164" r="13"/></g>${mark || ''}`, '0 0 420 200')
  };
})();
