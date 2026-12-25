/** Bukit wireframe khas feed Codelab, dipasang di dasar bagian. */
export default function Gunung({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[length:max(100%,60rem)_auto] bg-[center_top] bg-no-repeat lg:h-44 ${className}`}
      style={{ backgroundImage: 'url(/aset/gunung.webp)' }}
    />
  );
}
