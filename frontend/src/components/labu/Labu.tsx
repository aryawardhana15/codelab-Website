import { useId } from 'react';

const BADAN = 'M118 30 V126 L40 272 Q20 314 66 314 H234 Q280 314 260 272 L182 126 V30 Z';
const DASAR = 314;
const PUNCAK = 58;

interface LabuProps {
  warna?: string;
  isi?: number;
  gelembung?: number;
  className?: string;
}

/** Labu dari logo Codelab. Isi 0 sampai 100, gelembung 0 sampai 12. */
export default function Labu({ warna = '#FBBA45', isi = 40, gelembung = 5, className }: LabuProps) {
  const id = useId();
  const tinggi = ((DASAR - PUNCAK) * isi) / 100;
  const permukaan = DASAR - tinggi;

  return (
    <svg viewBox="0 0 300 340" className={className} aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <path d={BADAN} />
        </clipPath>
      </defs>
      <path d={BADAN} fill="#fff" />
      <g clipPath={`url(#${id})`}>
        <g className="labu-cairan" style={{ transform: `translateY(${permukaan}px)` }} fill={warna}>
          <path d="M-20 0 Q30 -12 80 0 T180 0 T280 0 T380 0 V340 H-20 Z" />
        </g>
        {isi > 0 &&
          Array.from({ length: gelembung }, (_, i) => (
            <circle
              key={i}
              className="labu-gelembung"
              cx={78 + ((i * 53) % 148)}
              cy={296 - ((i * 17) % 24)}
              r={5 + ((i * 3) % 6)}
              fill="#fff"
              stroke="#000"
              strokeWidth="3"
              style={
                {
                  animationDelay: `${(i * 0.47) % 2.6}s`,
                  '--naik': `-${Math.max(12, tinggi - 24)}px`,
                } as React.CSSProperties
              }
            />
          ))}
      </g>
      <path d={BADAN} fill="none" stroke="#000" strokeWidth="11" strokeLinejoin="round" />
      <rect x="98" y="14" width="104" height="24" rx="12" fill="#000" />
    </svg>
  );
}
