type Props = {
  className?: string;
  /** "light" = navy wordmark for light grounds, "dark" = white wordmark for blue/navy grounds. */
  tone?: "light" | "dark";
  title?: string;
};

/**
 * DUCA wordmark (paths from ducapump.com) with the country mark set top-right,
 * following the DUCA DE lock-up: thin, square-ended capitals in a steel blue,
 * about a third of the cap height, sitting on the cap line.
 */
export function Logo({ className, tone = "dark", title = "DUCA UK" }: Props) {
  const word = tone === "dark" ? "#FFFFFF" : "#10284E";
  const mark = tone === "dark" ? "#A9BEDF" : "#7A93BA";
  return (
    <svg
      className={className}
      viewBox="0 -9.5 233 60"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <g transform="translate(-860 -518)" fill={word}>
        <path
          d="M359.24,336.751H320.474v44.794h39.7c5.3-.624,6.236-6.859,6.236-6.859V343.61A9.685,9.685,0,0,0,359.24,336.751ZM356.9,372.243H331.076V346.417H356.9Z"
          transform="translate(539.526 186.827)"
        />
        <path
          d="M367.675,336.751h9.874v36.376h25.464V336.751h9.666v37.416s-.624,6.34-6.34,7.379H373.287a8.964,8.964,0,0,1-5.612-7.586Z"
          transform="translate(545.85 186.827)"
        />
        <path
          d="M459.066,336.751v10.185H423.522v25.879h35.545v8.73h-39.91s-4.261-.935-5.2-6.548V343.922a9.1,9.1,0,0,1,6.651-7.171Z"
          transform="translate(552.051 186.827)"
        />
        <path
          d="M496.939,336.751H467.63s-8.211,1.974-8.211,7.276v37.519H469.6V367.619h25.88v13.926h9.562V342.467S503.694,337.27,496.939,336.751Zm-1.455,21.1H469.292V346.417h26.192Z"
          transform="translate(558.142 186.827)"
        />
      </g>
      <g fill="none" stroke={mark} strokeWidth="1.9" strokeLinejoin="round">
        {/* U */}
        <path d="M209.6,-8.6 V1.3 A3.3,3.3 0 0 0 212.9,4.6 H215.3 A3.3,3.3 0 0 0 218.6,1.3 V-8.6" />
        {/* K */}
        <path d="M222.6,-8.6 V5.6" />
        <path d="M231.4,-8.6 L223.2,0.3" />
        <path d="M226.1,-2.9 L231.6,5.6" />
      </g>
    </svg>
  );
}
