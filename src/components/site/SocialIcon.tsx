import type { SVGProps } from "react";

export function SocialIcon({
  name,
  className = "size-4",
  ...props
}: {
  name: "LinkedIn" | "YouTube" | "Instagram" | string;
} & SVGProps<SVGSVGElement>) {
  switch (name.toLowerCase()) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
          <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#0A66C2" />
          <path
            d="M8.1 10.2v7.2H5.6v-7.2h2.5ZM6.85 6.3a1.45 1.45 0 1 1 0 2.9 1.45 1.45 0 0 1 0-2.9Zm11.55 6.6v4.5h-2.5v-4.1c0-1.03-.37-1.74-1.3-1.74-.71 0-1.13.48-1.32.94-.07.17-.08.4-.08.63v4.27H10.7s.03-6.93 0-7.2h2.5v1.02c.33-.51.92-1.24 2.25-1.24 1.64 0 2.95 1.07 2.95 3.38v-.46Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
          <path
            d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46A2.78 2.78 0 0 0 1.46 6.42 29.02 29.02 0 0 0 1 12a29.02 29.02 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 1.96C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29.02 29.02 0 0 0 23 12a29.02 29.02 0 0 0-.46-5.58Z"
            fill="#FF0000"
          />
          <polygon points="9.75 15.2 15.7 12 9.75 8.8" fill="#FFFFFF" />
        </svg>
      );
    case "instagram":
    case "insta":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
          <defs>
            <linearGradient id="ig-brand-grad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="45%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#ig-brand-grad)" />
          <rect x="5.5" y="5.5" width="13" height="13" rx="3.8" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.1" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="16.1" cy="7.9" r="1.05" fill="#FFFFFF" />
        </svg>
      );
    default:
      return null;
  }
}
