// The picture of the Synapse Linux post: the card of the blog and the header of the post show the same image.
// Tux, the penguin of Linux, stands in an orange glow. Around him are the things of the post: Btrfs blocks (one of them changed),
// a snapshot with a rollback, the Btrfs partition and the GRUB menu. Only the colours of the site palette. The text is large,
// because the picture is shown at about 260px.

const OUTLINE = 'fill="#ffffff" fill-opacity=".12" stroke="#ffffff" stroke-opacity=".4" stroke-width="3"';
const BLOCKS = [170, 240, 310];

export const SYNAPSE_ART = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
<rect width="600" height="600" fill="#111111"/>
<circle cx="300" cy="316" r="236" fill="#f17a3e" fill-opacity=".16"/>
<circle cx="300" cy="316" r="256" fill="none" stroke="#f17a3e" stroke-opacity=".55" stroke-width="3"/>
<g stroke="#111111" stroke-width="4" stroke-linejoin="round">
<ellipse cx="244" cy="484" rx="44" ry="18" fill="#d97706"/>
<ellipse cx="356" cy="484" rx="44" ry="18" fill="#d97706"/>
<ellipse cx="186" cy="352" rx="28" ry="86" fill="#475569" transform="rotate(16 186 352)"/>
<ellipse cx="414" cy="352" rx="28" ry="86" fill="#475569" transform="rotate(-16 414 352)"/>
<ellipse cx="300" cy="346" rx="122" ry="148" fill="#475569"/>
<ellipse cx="300" cy="376" rx="82" ry="106" fill="#ffffff"/>
<ellipse cx="300" cy="228" rx="84" ry="88" fill="#475569"/>
<ellipse cx="272" cy="214" rx="22" ry="27" fill="#ffffff"/>
<ellipse cx="328" cy="214" rx="22" ry="27" fill="#ffffff"/>
<path d="M258 254Q300 230 342 254Q334 296 300 300Q266 296 258 254Z" fill="#d97706"/>
</g>
<circle cx="279" cy="220" r="9" fill="#111111"/>
<circle cx="321" cy="220" r="9" fill="#111111"/>
<g font-family="monospace" font-weight="700" fill="#ffffff" text-anchor="middle">
${BLOCKS.map((y, index) => `<rect x="40" y="${y}" width="60" height="60" rx="12" ${index === 1 ? 'fill="#f17a3e"' : OUTLINE}/>`).join('')}
<rect x="410" y="150" width="150" height="56" rx="14" ${OUTLINE}/>
<text x="485" y="187" font-size="25">snapshot</text>
<rect x="410" y="224" width="150" height="56" rx="14" fill="#f17a3e"/>
<text x="485" y="261" font-size="25">rollback</text>
<rect x="40" y="504" width="128" height="58" rx="14" fill="#2563eb"/>
<text x="104" y="543" font-size="28">Btrfs</text>
<rect x="432" y="504" width="128" height="58" rx="14" ${OUTLINE}/>
<text x="496" y="543" font-size="28">GRUB</text>
</g>
</svg>`;

// Safe inside a CSS url('...') and inside an attribute.
export const SYNAPSE_ART_URI = `data:image/svg+xml,${encodeURIComponent(SYNAPSE_ART).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29')}`;
