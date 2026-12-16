export default function Gem({ shape, tint = '#cfe4e2', tint2 = '#7fa5a8', size = 120, uid }: { shape: string; tint?: string; tint2?: string; size?: number; uid?: string }) {
  const id = uid || shape + tint;
  const gid = `g-${id.replace(/[^a-zA-Z0-9]/g, '')}`;
  const defs = (
    <defs>
      <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity=".9" />
        <stop offset="26%" stopColor={tint} stopOpacity=".96" />
        <stop offset="58%" stopColor={tint2} />
        <stop offset="82%" stopColor={tint} />
        <stop offset="100%" stopColor={tint2} />
      </linearGradient>
    </defs>
  );
  const facet = 'rgba(255,255,255,.8)';
  const edge = 'rgba(7,27,18,.42)';
  let body: React.ReactNode;
  switch (shape) {
    case 'Ovale':
      body = (<><ellipse cx="50" cy="50" rx="30" ry="41" fill={`url(#${gid})`} stroke={edge} strokeWidth="1.4" /><ellipse cx="50" cy="50" rx="18" ry="28" fill="none" stroke={facet} strokeWidth="1.2" /><path d="M20 50 H80 M50 9 V91 M32 26 L68 74 M68 26 L32 74" stroke={facet} strokeWidth="1" fill="none" /></>);
      break;
    case 'Poire':
      body = (<><path d="M50 8 C62 30 84 48 84 68 A34 30 0 1 1 16 68 C16 48 38 30 50 8Z" fill={`url(#${gid})`} stroke={edge} strokeWidth="1.4" /><path d="M50 24 C58 40 72 54 72 68 A22 20 0 1 1 28 68 C28 54 42 40 50 24Z" fill="none" stroke={facet} strokeWidth="1.2" /><path d="M50 8 V98 M16 68 H84 M28 68 L50 24 L72 68" stroke={facet} strokeWidth="1" fill="none" /></>);
      break;
    case 'Émeraude':
      body = (<><rect x="24" y="14" width="52" height="72" fill={`url(#${gid})`} stroke={edge} strokeWidth="1.4" /><rect x="34" y="25" width="32" height="50" fill="none" stroke={facet} strokeWidth="1.2" /><path d="M24 14 L34 25 L66 25 L76 14 M24 86 L34 75 L66 75 L76 86 M34 25 V75 M66 25 V75" stroke={facet} strokeWidth="1" fill="none" /></>);
      break;
    case 'Princesse':
      body = (<><rect x="18" y="18" width="64" height="64" fill={`url(#${gid})`} stroke={edge} strokeWidth="1.4" /><rect x="32" y="32" width="36" height="36" fill="none" stroke={facet} strokeWidth="1.2" /><path d="M18 18 L32 32 M82 18 L68 32 M18 82 L32 68 M82 82 L68 68 M18 50 H82 M50 18 V82" stroke={facet} strokeWidth="1" fill="none" /></>);
      break;
    case 'Radiant':
      body = (<><polygon points="32,14 68,14 86,32 86,68 68,86 32,86 14,68 14,32" fill={`url(#${gid})`} stroke={edge} strokeWidth="1.4" /><polygon points="40,28 60,28 72,40 72,60 60,72 40,72 28,60 28,40" fill="none" stroke={facet} strokeWidth="1.2" /><path d="M32 14 L40 28 M68 14 L60 28 M86 32 L72 40 M86 68 L72 60 M68 86 L60 72 M32 86 L40 72 M14 68 L28 60 M14 32 L28 40" stroke={facet} strokeWidth="1" fill="none" /></>);
      break;
    case 'Marquise':
      body = (<><path d="M50 6 C72 26 88 42 88 50 C88 58 72 74 50 94 C28 74 12 58 12 50 C12 42 28 26 50 6Z" fill={`url(#${gid})`} stroke={edge} strokeWidth="1.4" /><path d="M50 20 C64 36 76 46 76 50 C76 54 64 64 50 80 C36 64 24 54 24 50 C24 46 36 36 50 20Z" fill="none" stroke={facet} strokeWidth="1.2" /><path d="M50 6 V94 M12 50 H88" stroke={facet} strokeWidth="1" fill="none" /></>);
      break;
    case 'Coussin':
      body = (<><rect x="17" y="17" width="66" height="66" rx="20" fill={`url(#${gid})`} stroke={edge} strokeWidth="1.4" /><rect x="31" y="31" width="38" height="38" rx="12" fill="none" stroke={facet} strokeWidth="1.2" /><path d="M17 38 L31 31 M83 38 L69 31 M17 62 L31 69 M83 62 L69 69 M50 17 V31 M50 69 V83 M17 50 H31 M69 50 H83" stroke={facet} strokeWidth="1" fill="none" /></>);
      break;
    default: // Ronde
      body = (<><circle cx="50" cy="50" r="38" fill={`url(#${gid})`} stroke={edge} strokeWidth="1.4" /><polygon points="50,26 67,33 74,50 67,67 50,74 33,67 26,50 33,33" fill="none" stroke={facet} strokeWidth="1.2" /><circle cx="50" cy="50" r="11" fill="none" stroke={facet} strokeWidth="1.2" /><path d="M50 12 V26 M50 74 V88 M12 50 H26 M74 50 H88 M23 23 L33 33 M77 23 L67 33 M23 77 L33 67 M77 77 L67 67" stroke={facet} strokeWidth="1" fill="none" /></>);
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 14px 22px rgba(7,27,18,.22))' }} aria-label={`Diamant ${shape}`}>
      {defs}{body}
      <path d="M34 22 L40 14 L48 22" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".9" />
    </svg>
  );
}
