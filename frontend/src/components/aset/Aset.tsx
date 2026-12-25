/* eslint-disable @next/next/no-img-element */
const UKURAN = {
  'robot-piala': [620, 549],
  'robot-senang': [560, 479],
  'robot-wisuda': [352, 520],
  'robot-baca': [482, 560],
  'robot-lambai': [604, 620],
  piala: [392, 420],
  python: [206, 220],
  otak: [400, 372],
  folder: [440, 382],
  'folder-ai': [420, 330],
  megafon: [460, 365],
  tangan: [420, 304],
  seru: [218, 300],
  sirkuit: [1200, 114],
  bunga: [307, 320],
  kilau: [260, 260],
  'kilau-kuning': [260, 260],
} as const;

export type NamaAset = keyof typeof UKURAN;

interface AsetProps {
  nama: NamaAset;
  className?: string;
  alt?: string;
  segera?: boolean;
}

/** Aset gambar Codelab. Tanpa alt berarti hiasan dan dilewati pembaca layar. */
export default function Aset({ nama, className = '', alt = '', segera = false }: AsetProps) {
  const [width, height] = UKURAN[nama];
  return (
    <img
      src={`/aset/${nama}.webp`}
      width={width}
      height={height}
      alt={alt}
      loading={segera ? 'eager' : 'lazy'}
      draggable={false}
      className={`pointer-events-none h-auto select-none ${className}`}
    />
  );
}
