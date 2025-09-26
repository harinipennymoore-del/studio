import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(195, 80%, 50%)', stopOpacity: 1 }} />
        </radialGradient>
      </defs>
      <path
        d="M20,80 C5,65 5,35 20,20 C35,5 65,5 80,20 C95,35 95,65 80,80 C65,95 35,95 20,80 Z"
        fill="url(#grad1)"
      />
      <circle cx="50" cy="50" r="15" fill="white" />
      <circle cx="50" cy="50" r="7" fill="black" />
      <path
        d="M35,65 Q50,75 65,65"
        stroke="white"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
