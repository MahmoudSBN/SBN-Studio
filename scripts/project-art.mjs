import { writeFileSync } from 'node:fs';
const save=(name,body)=>writeFileSync('public/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 640">${body}</svg>`);
const grain=`<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" stitchTiles="stitch"/></filter>`;
save('aster-house',`<defs>
  <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#e8e0d4"/><stop offset="1" stop-color="#bfb3a1"/></linearGradient>
  <linearGradient id="cover" x2=".8" y2="1"><stop stop-color="#3c403b"/><stop offset="1" stop-color="#151d1c"/></linearGradient>
  <linearGradient id="concrete" x2="1" y2=".7"><stop stop-color="#d7d4c6"/><stop offset="1" stop-color="#706f62"/></linearGradient>
  <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="19"/></filter>
  ${grain}
</defs>
<path fill="url(#bg)" d="M0 0h800v640H0z"/>
<path d="M0 420 800 200v440H0z" fill="#d6cbb9" opacity=".22"/>
<g transform="translate(413 316) rotate(-12)">
  <rect x="-193" y="-238" width="408" height="508" rx="4" fill="#3e3325" opacity=".45" filter="url(#shadow)" transform="translate(17 19)"/>
  <path d="M-194-238h389v490h-389z" fill="#242824"/>
  <path d="M-185 239h382v17h-382z" fill="#c8c1ae"/>
  <path d="M-185 244h382m-382 5h382m-382 4h382" stroke="#938c7b" stroke-width="1"/>
  <path d="M-195-243h390v482h-390z" fill="url(#cover)"/>
  <path d="M-195-243h9v482h-9z" fill="#596057" opacity=".6"/>
  <text x="-166" y="-199" fill="#e2dfd1" font-family="Arial,sans-serif" font-size="9" letter-spacing="3">ARCHITECTURE / 01</text>
  <text x="-168" y="-140" fill="#e7e2d3" font-family="Georgia,serif" font-size="47" letter-spacing="-3">Aster House</text>
  <path d="M-166 104  -62 -52  71 -92  164 -39  164 119  22 182z" fill="#202823"/>
  <path d="M-166 104 -62 -52  35 -22  22 182z" fill="url(#concrete)"/>
  <path d="M-62 -52 71 -92 164 -39 35 -22z" fill="#b9b7a6"/>
  <path d="M35 -22 164 -39 164 119 22 182z" fill="#676b5c"/>
  <g fill="none" stroke="#454c42" stroke-width="2" opacity=".85">
    ${Array.from({length:12},(_,i)=>`<path d="M${-62-i*8} ${-52+i*12} L${35-i*1.1} ${-22+i*17}"/>`).join('')}
    ${Array.from({length:10},(_,i)=>`<path d="M${38+i*13} ${-22-i*1.7} L${26+i*15} ${177-i*6.5}"/>`).join('')}
  </g>
  <path d="M-166 104 22 182 164 119" stroke="#dad6c5" opacity=".6" fill="none"/>
  <text x="-165" y="216" fill="#dedbcc" font-family="Arial,sans-serif" font-size="8" letter-spacing="2">A STUDY IN STRUCTURE</text>
</g>
<path d="M0 0h800v640H0z" filter="url(#grain)" opacity=".045" style="mix-blend-mode:multiply"/>`);

save('serein',`<defs>
  <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#e5dce4"/><stop offset="1" stop-color="#b8a8b7"/></linearGradient>
  <linearGradient id="glass"><stop stop-color="#322237"/><stop offset=".14" stop-color="#68465f"/><stop offset=".28" stop-color="#856277"/><stop offset=".48" stop-color="#57374f"/><stop offset=".82" stop-color="#37243c"/><stop offset="1" stop-color="#251e30"/></linearGradient>
  <linearGradient id="cap"><stop stop-color="#2b252d"/><stop offset=".22" stop-color="#5a4b58"/><stop offset=".6" stop-color="#342b37"/><stop offset="1" stop-color="#211b24"/></linearGradient>
  <linearGradient id="paper"><stop stop-color="#d4c3cf"/><stop offset=".25" stop-color="#f3e7e8"/><stop offset="1" stop-color="#dacbd6"/></linearGradient>
  <filter id="s" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="18"/></filter>${grain}
</defs>
<path fill="url(#bg)" d="M0 0h800v640H0z"/>
<path d="M0 455 800 411v229H0z" fill="#d0c0cb" opacity=".5"/>
<path d="m246 535 200 35 274-74-241-34z" fill="#5f4c5d" opacity=".4" filter="url(#s)"/>
<g transform="translate(395 114)">
  <path d="M0 30 98 0 176 25 77 56z" fill="#e2d4df"/>
  <path d="M0 30 77 56v350L0 380z" fill="#b9a4b5"/>
  <path d="M77 56 176 25v350l-99 31z" fill="#d2bdce"/>
  <path d="M89 112 165 88" stroke="#a48ea1" stroke-width="1"/>
  <text x="90" y="147" transform="rotate(-17 90 147)" font-family="Georgia,serif" font-size="28" letter-spacing="-2" fill="#4a364b">Serein</text>
  <text x="92" y="340" transform="rotate(-17 92 340)" font-family="Arial,sans-serif" font-size="7" letter-spacing="1.2" fill="#59475b">FACE SERUM</text>
</g>
<g transform="translate(235 165)">
  <ellipse cx="80" cy="359" rx="81" ry="13" fill="#594455" opacity=".35"/>
  <path d="M18 113 Q18 92 40 80 L44 63h74l4 17q22 12 22 33v221q0 24-63 26-63-2-63-26z" fill="url(#glass)"/>
  <ellipse cx="81" cy="64" rx="38" ry="10" fill="#795c70"/>
  <path d="M42 28q39-12 78 0v37q-39 14-78 0z" fill="url(#cap)"/>
  <ellipse cx="81" cy="28" rx="39" ry="10" fill="#62515e"/>
  <path d="M55 22v-8Q55 0 81 0t26 14v8q-26 10-52 0" fill="url(#cap)"/>
  <path d="M19 153q62 13 124 0v128q-62 15-124 0z" fill="url(#paper)"/>
  <text x="81" y="207" text-anchor="middle" font-family="Georgia,serif" font-size="34" letter-spacing="-2" fill="#443447">Serein</text>
  <path d="M53 219h56" stroke="#9e899b" stroke-width=".8"/>
  <text x="81" y="238" text-anchor="middle" font-family="Arial,sans-serif" font-size="7" letter-spacing="1.3" fill="#584759">FACE SERUM</text>
  <text x="81" y="268" text-anchor="middle" font-family="Arial,sans-serif" font-size="7" fill="#584759">30 ML / 1 FL OZ</text>
  <path d="M30 117v23m0 151v35" stroke="#b68b9e" stroke-width="3" opacity=".35" stroke-linecap="round"/>
</g>
<path d="M0 0h800v640H0z" filter="url(#grain)" opacity=".04" style="mix-blend-mode:multiply"/>`);

const waves=Array.from({length:38},(_,i)=>{const y=156+i*8;return `<path d="M-20 ${y+65} C 100 ${y-115}, 170 ${y+150}, 270 ${y+20} S 430 ${y-100}, 550 ${y+25} S 700 ${y+65}, 800 ${y-80}" fill="none" stroke="${i%4===0?'#9cc9ff':'#4b85ff'}" stroke-width="${i%4===0?2:1.1}" opacity=".9"/>`}).join('');
save('onda',`<defs>
  <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#9cb5dd"/><stop offset="1" stop-color="#657fae"/></linearGradient>
  <linearGradient id="screen" x2="1" y2="1"><stop stop-color="#101d43"/><stop offset=".6" stop-color="#173a9c"/><stop offset="1" stop-color="#235ed1"/></linearGradient>
  <filter id="s" x="-50%" y="-70%" width="200%" height="240%"><feGaussianBlur stdDeviation="20"/></filter>
  <clipPath id="clip"><rect x="0" y="0" width="610" height="394" rx="3"/></clipPath>${grain}
</defs>
<path fill="url(#bg)" d="M0 0h800v640H0z"/>
<g transform="translate(103 145) rotate(-8 305 197)">
  <rect x="8" y="17" width="617" height="404" rx="10" fill="#253a65" opacity=".48" filter="url(#s)"/>
  <rect x="-9" y="-9" width="628" height="414" rx="9" fill="#101a2e"/>
  <g clip-path="url(#clip)">
    <rect width="610" height="394" fill="url(#screen)"/>
    <g transform="translate(-12 20) scale(.86 .9)">${waves}</g>
    <text x="27" y="44" fill="#e5edff" font-family="Arial,sans-serif" font-weight="700" font-size="23" letter-spacing="-1.8">onda.</text>
    <text x="464" y="40" fill="#c9d8ff" font-family="Arial,sans-serif" font-size="8" letter-spacing="1.5">SOUND / 01</text>
    <text x="27" y="323" fill="#e1eaff" font-family="Arial,sans-serif" font-weight="700" font-size="43" letter-spacing="-2.5">Frequency</text>
    <text x="27" y="362" fill="#e1eaff" font-family="Arial,sans-serif" font-weight="700" font-size="43" letter-spacing="-2.5">in motion.</text>
    <circle cx="555" cy="345" r="24" fill="none" stroke="#b4d0ff"/><path d="m546 354 17-17m-14 0h14v14" fill="none" stroke="#dbe7ff" stroke-width="1.5"/>
  </g>
</g>
<path d="M0 0h800v640H0z" filter="url(#grain)" opacity=".035" style="mix-blend-mode:multiply"/>`);
