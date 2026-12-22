// The picture of the Synapse Linux post: the card of the blog and the header of the post show the same image.
// It is drawn from the real things of the post (the three partitions, the Btrfs subvolumes, a snapshot that shares blocks
// with the live system, and the boot chain), only in the colours of the site palette. The text is large, because the
// picture is shown at about 260px.

const OUTLINE = 'fill="#ffffff" fill-opacity=".12" stroke="#ffffff" stroke-opacity=".4" stroke-width="3"';
const BLOCK = (x: number, y: number, changed: boolean) => `<rect x="${x}" y="${y}" width="72" height="72" rx="12" ${changed ? 'fill="#f17a3e"' : OUTLINE}/>`;

const SUBVOLUMES = [['@', 40, 70], ['@home', 120, 130], ['@snapshots', 258, 200]] as const;
const CHAIN = [['UEFI', 40, 118], ['shim', 170, 118], ['GRUB', 300, 128], ['kernel', 440, 120]] as const;

export const SYNAPSE_ART = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
<rect width="600" height="600" fill="#111111"/>
<g font-family="monospace" font-weight="700" fill="#ffffff" text-anchor="middle">
<rect x="40" y="40" width="80" height="96" rx="14" fill="#475569"/>
<text x="80" y="98" font-size="26">EFI</text>
<rect x="128" y="40" width="180" height="96" rx="14" fill="#d97706"/>
<text x="218" y="98" font-size="26">RECOVERY</text>
<rect x="316" y="40" width="244" height="96" rx="14" fill="#2563eb"/>
<text x="438" y="98" font-size="34">Btrfs</text>
${SUBVOLUMES.map(([name, x, width]) => `<rect x="${x + 0}" y="152" width="${width}" height="52" rx="12" ${OUTLINE}/><text x="${x + width / 2}" y="187" font-size="26">${name}</text>`).join('')}
<text x="40" y="258" font-size="24" fill-opacity=".7" text-anchor="start">SNAPSHOT</text>
${Array.from({ length: 6 }, (_, index) => BLOCK(40 + index * 88, 270, false)).join('')}
<text x="40" y="382" font-size="24" fill-opacity=".7" text-anchor="start">LIVE</text>
${Array.from({ length: 6 }, (_, index) => BLOCK(40 + index * 88, 394, index === 1 || index === 4)).join('')}
${CHAIN.map(([name, x, width], index) => `<rect x="${x}" y="504" width="${width}" height="60" rx="14" ${OUTLINE}/><text x="${x + width / 2}" y="543" font-size="26">${name}</text>${index < 3 ? `<path d="M${x + width + 5} 522l10 12-10 12" fill="none" stroke="#f17a3e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}`).join('')}
</g>
</svg>`;

// Safe inside a CSS url('...') and inside an attribute.
export const SYNAPSE_ART_URI = `data:image/svg+xml,${encodeURIComponent(SYNAPSE_ART).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29')}`;
