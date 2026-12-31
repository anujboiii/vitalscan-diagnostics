interface VitalScanLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function VitalScanLogo({ variant = 'dark', compact = false }: VitalScanLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="11"
          fill={isLight ? '#14B8A6' : '#0B2545'}
        />
        {/* Outer precision scan bracket */}
        <path
          d="M11 15.5V12.5C11 11.67 11.67 11 12.5 11H15.5M24.5 11H27.5C28.33 11 29 11.67 29 12.5V15.5M29 24.5V27.5C29 28.33 28.33 29 27.5 29H24.5M15.5 29H12.5C11.67 29 11 28.33 11 27.5V24.5"
          stroke={isLight ? '#06172B' : '#2DD4BF'}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        {/* Diagnostic pulse waveform */}
        <path
          d="M11.5 20H15.5L18 14.5L21.5 25.5L24.2 20H28.5"
          stroke={isLight ? '#FFFFFF' : '#FFFFFF'}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`text-[17px] font-extrabold tracking-[-0.03em] ${
            isLight ? 'text-white' : 'text-navy-900'
          }`}
        >
          VITAL<span className={isLight ? 'text-teal-400' : 'text-teal-600'}>SCAN</span>
        </span>
        {!compact && (
          <span
            className={`mt-0.5 text-[9.5px] font-semibold tracking-[0.2em] uppercase ${
              isLight ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Diagnostics
          </span>
        )}
      </span>
    </span>
  );
}
