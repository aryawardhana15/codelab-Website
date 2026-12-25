interface JendelaProps {
  judul: string;
  children: React.ReactNode;
  className?: string;
}

/** Bingkai jendela browser seperti di materi Codelab. */
export default function Jendela({ judul, children, className = '' }: JendelaProps) {
  return (
    <div className={`kotak overflow-hidden ${className}`}>
      <div className="flex items-center gap-2 border-b-[3px] border-black bg-[#FFE9A8] px-4 py-3">
        <span className="h-4 w-4 rounded-full border-2 border-black bg-[#FF6257]" />
        <span className="h-4 w-4 rounded-full border-2 border-black bg-[#FFC52E]" />
        <span className="h-4 w-4 rounded-full border-2 border-black bg-[#34C26B]" />
        <span className="ml-2 truncate font-bold">{judul}</span>
      </div>
      {children}
    </div>
  );
}
