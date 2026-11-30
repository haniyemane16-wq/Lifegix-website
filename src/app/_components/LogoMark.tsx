// Beeldmerk van Lifegix: een L van drie bij drie blokken met een paars vierkant
// in de hoek. Balk, vierkant en beide gaten zijn precies 1 blok.
export default function LogoMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
      <rect x="0" y="0" width="30" height="90" fill="#ededed" />
      <rect x="0" y="60" width="90" height="30" fill="#ededed" />
      <rect x="60" y="0" width="30" height="30" fill="#a78bfa" />
    </svg>
  );
}
