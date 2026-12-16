const models = {
  pingo: {
    color:'#f9e573', shade:'#f6ce52',
    outline:'M33 69C31 47 53 22 78 22C101 22 116 44 116 66C116 90 99 100 73 100C50 100 35 91 33 69Z',
    detail:'<path d="M42 54Q46 44 56 37" stroke="#fffbd5" stroke-width="4"/>',
    eyes:[[63,61,2.7,4.6],[86,61,2.7,4.6]],smile:'M70 69q4 6 9 0',mouth:[75,71],
    prop:`<g transform="translate(108 83)">
      <circle r="20" fill="#74aec7"/>
      <circle r="17.5" stroke="none" fill="#fff9d8"/>
      <g class="needle" stroke-width="2.1">
        <path d="M9-9L3 3-9 10-4-3Z" fill="#7baec5"/>
        <path d="M9-9L3 3-4-3Z" fill="#e77550"/>
      </g></g>`
  },
  lina: {
    color:'#b0d591',shade:'#94c577',
    outline:'M34 70C27 43 50 29 72 24Q99 18 111 9C132 53 123 78 101 92C81 105 44 102 34 70Z',
    detail:'',
    eyes:[[64,60,4.3,6.7],[98,65,2.4,4.3]],smile:'M82 73q4 5 8 0',mouth:[86,75],
    prop:`<g class="lens">
      <path d="M53 72L37 89" stroke-width="12"/>
      <path d="M53 72L37 89" stroke="#b47541" stroke-width="7"/>
      <circle cx="64" cy="60" r="16.5" fill="#ffcc4e" stroke="#483621" stroke-width="2.6"/>
      <circle cx="64" cy="60" r="12.4" fill="#e3f1dc" stroke="#715021" stroke-width="1.8"/>
      <path d="M55 57q1-5 6-6" stroke="#fff" stroke-width="2.5"/>
    </g>`
  },
  cora: {
    color:'#fba590',shade:'#f18b7d',
    outline:'M28 68C24 38 64 23 100 9C119 36 124 62 106 84Q94 100 65 98C44 97 30 88 28 68Z',
    detail:'<path d="M39 54Q42 47 51 40" stroke="#fff4dd" stroke-width="4"/>',
    eyes:[[62,56,2.6,4.7],[85,56,2.6,4.7]],smile:'M70 65q4 5 8 0',mouth:[74,67],
    prop:`<g class="atlas" stroke-width="2.6">
      <path d="M81 74L99 67L115 73L133 67V96L115 103L99 97L81 103Z" fill="#fff7d1"/>
      <path d="M84 78l8-5 5 3-1 7-5 8-6-5ZM102 78l7 2 3 6-4 8-5-6ZM117 77l7-5 6 5-3 6-4 2-3 8-3-4Z" stroke="none" fill="#91ba72"/>
      <path d="M99 69v27m16-22v27" stroke="#8f8654" stroke-width="1.8"/>
    </g>`
  },
  nilo: {
    color:'#a6cee5',shade:'#87b7d5',
    outline:'M32 79Q33 67 55 35L96 27Q117 54 125 78Q132 100 83 100Q25 101 32 79Z',
    detail:'',
    eyes:[[68,65,2.6,4.5],[91,65,2.6,4.5]],smile:'M75 73q5 6 10 0',mouth:[80,75],
    prop:`<path d="M45 35C47 3 91-2 101 28Z" fill="#efd295"/>
      <path d="M67 11Q60 19 60 32" stroke-width="2"/>
      <path d="M35 42C35 27 99 22 113 29Q120 36 107 38Q67 39 41 46Q35 47 35 42Z" fill="#e5b865"/>
      <g class="sprig"><path d="M95 40Q102 17 130 20Q125 42 95 40Z" fill="#97c653"/><path d="M93 43L118 27" stroke-width="2"/></g>`
  },
  tito: {
    color:'#d1bdeb',shade:'#b9a2da',
    outline:'M45 95C23 97 19 74 30 64C16 50 31 31 47 34C53 14 79 12 88 28C102 20 121 30 119 46C140 46 144 72 127 79Q125 102 98 97Q82 107 63 96Q54 99 45 95Z',
    detail:'<path d="M36 50q1-6 8-8" stroke="#f3e9ff" stroke-width="4"/>',
    eyes:[[59,61,2.6,4.5],[82,61,2.6,4.5]],smile:'M66 69q5 6 10 0',mouth:[71,71],
    prop:`<g transform="translate(96 65) rotate(8 23 19)">
      <rect width="47" height="39" rx="5" fill="#ffbf62"/>
      <rect x="5" y="5" width="37" height="29" rx="2" fill="#fff8dd" stroke-width="1.8"/>
      <path d="M6 13h35M6 26h35" stroke-width="2"/>
      <g stroke-width="1.7">
        <circle cx="12" cy="13" r="5" fill="#ff7962"/>
        <circle class="counting-bead" cx="35" cy="13" r="5" fill="#ff7962"/>
        <circle cx="12" cy="26" r="5" fill="#53c6be"/>
        <circle cx="23" cy="26" r="5" fill="#53c6be"/>
        <circle cx="35" cy="26" r="5" fill="#53c6be"/>
      </g>
    </g>`
  }
};
function eye([x,y,rx,ry]){
  return `<g transform="translate(${x} ${y})">
    <ellipse class="eye" rx="${rx}" ry="${ry}" fill="#243449" stroke="none"/>
    <path class="lid" d="M-5 1Q0-4 5 1"/>
  </g>`;
}

export function portrait(id){
  const m=models[id]||models.nilo;
  const [x,y]=m.mouth;
  return `<svg viewBox="0 -17 160 132" aria-hidden="true" fill="none" stroke="#22344b" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">
  <defs>
    <linearGradient id="wash" x2=".35" y2="1"><stop stop-color="${m.color}"/><stop offset="1" stop-color="${m.shade}" stop-opacity=".46"/></linearGradient><pattern id="pencil" width="7" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(39)">
      <path d="M2 1v9m3-4v7" stroke="#ffffe8" stroke-width="1.35"/>
    </pattern>
    <clipPath id="body-mask"><path d="${m.outline}"/></clipPath>
  </defs>
  <ellipse class="shadow" cx="80" cy="104" rx="41" ry="3" fill="#d8cfb7" stroke="none"/>
  <g class="actor"><g class="breath">
    <g clip-path="url(#body-mask)" stroke="none">
      <rect width="160" height="114" fill="${m.color}"/>
      <rect width="160" height="114" fill="url(#wash)"/>
      <rect width="160" height="114" fill="url(#pencil)" opacity=".22"/>
    </g>
    <path d="${m.outline}"/>${m.detail}
    <g class="features">

      <g class="hat">${m.prop}</g>
      <g class="look">${m.eyes.map(eye).join('')}</g>
      <path class="smile" d="${m.smile}"/>
      <ellipse class="mouth" cx="${x}" cy="${y}" rx="4.6" ry=".9" fill="#6e3542" opacity="0"/>
    </g>
  </g></g></svg>`;
}

export const motion=`
.eye,.shadow,.lens,.atlas,.sprig {transform-box:fill-box;transform-origin:center}
.lid{opacity:0;fill:none}.features{pointer-events:none}
@media(prefers-reduced-motion:no-preference){
  :host([visible]) .needle{animation:compass 4s ease-in-out infinite}
  :host([visible]) .lens{animation:peek 5s ease-in-out infinite}
  :host([visible]) .atlas{animation:unfold 4.5s ease-in-out infinite}
  :host([visible]) .sprig{animation:breeze 3.5s ease-in-out infinite;transform-origin:bottom left}
  :host([visible]) .counting-bead{animation:count 4s ease-in-out infinite}
  @keyframes compass{0%,58%,100%{transform:rotate(0)}70%{transform:rotate(80deg)}85%{transform:rotate(-24deg)}}
  @keyframes peek{0%,60%,100%{transform:scale(1)}75%,85%{transform:scale(1.15)}}
  @keyframes unfold{0%,66%,100%{transform:scaleX(1)}78%{transform:scaleX(.72) translateY(-4px) rotate(-8deg)}}
  @keyframes breeze{0%,55%,100%{transform:rotate(0)}70%{transform:rotate(-17deg)}85%{transform:rotate(7deg)}}
  @keyframes count{0%,48%,100%{transform:translateX(0)}60%,84%{transform:translateX(-12px)}}
}`;
