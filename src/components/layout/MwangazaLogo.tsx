import type { SVGProps } from 'react';

export function MwangazaLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 40"
      aria-label="Mwangaza365 Logo"
      {...props}
    >
      <text
        x="0"
        y="30"
        fontFamily="'Playfair Display', serif"
        fontSize="32"
        fontWeight="bold"
        fill="currentColor"
      >
        Mwangaza
        <tspan fill="hsl(var(--accent))">365</tspan>
      </text>
    </svg>
  );
}
