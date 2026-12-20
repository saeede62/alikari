/* Light line icons — one stroke weight, currentColor, no external dependency. */

function Svg({ size = 20, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const SearchIcon = (p) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.7-3.7" />
  </Svg>
)

export const ChevronDownIcon = (p) => (
  <Svg {...p}>
    <path d="M6 9.5l6 5.5 6-5.5" />
  </Svg>
)

export const ArrowRightIcon = (p) => (
  <Svg {...p}>
    <path d="M4 12h15" />
    <path d="M13 6l6 6-6 6" />
  </Svg>
)

export const ArrowUpIcon = (p) => (
  <Svg {...p}>
    <path d="M12 20V5" />
    <path d="M6 11l6-6 6 6" />
  </Svg>
)

export const CloseIcon = (p) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
)

export const MenuIcon = (p) => (
  <Svg {...p}>
    <path d="M4 8h16M4 16h16" />
  </Svg>
)

export const GlobeIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M3.4 12h17.2" />
    <path d="M12 3.4c2.7 2.7 2.7 14.5 0 17.2-2.7-2.7-2.7-14.5 0-17.2z" />
  </Svg>
)

export const HandshakeIcon = (p) => (
  <Svg {...p}>
    <path d="M2.5 10.5l4-3 5.5 2.8 5.5-2.8 4 3" />
    <path d="M6 12.5l3.8 3.8a3.2 3.2 0 004.5 0l3.7-3.8" />
    <path d="M9.5 15.5l1.6 1.6" />
  </Svg>
)

export const UsersIcon = (p) => (
  <Svg {...p}>
    <circle cx="9.2" cy="9" r="3.1" />
    <path d="M3.4 19.5c0-3.2 2.6-5.4 5.8-5.4s5.8 2.2 5.8 5.4" />
    <path d="M16.2 5.8a3 3 0 010 6" />
    <path d="M17.6 19.5c0-2.1-.6-3.7-1.8-4.8" />
  </Svg>
)

export const ShieldIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3.2l7 2.9v5c0 4.4-2.9 7.8-7 9.7-4.1-1.9-7-5.3-7-9.7v-5l7-2.9z" />
    <path d="M9 12l2.2 2.2 4-4.2" />
  </Svg>
)

export const TruckIcon = (p) => (
  <Svg {...p}>
    <path d="M2.6 7.5h10.2v8.4H2.6z" />
    <path d="M12.8 11h3.6l3 3v1.9h-6.6" />
    <circle cx="7" cy="17.6" r="1.6" />
    <circle cx="16.6" cy="17.6" r="1.6" />
  </Svg>
)

export const PhoneIcon = (p) => (
  <Svg {...p}>
    <path d="M6.2 3.4h2.9l1.8 4.6-2.2 1.4a12.4 12.4 0 005.9 5.9l1.4-2.2 4.6 1.8v2.9a2 2 0 01-2 2A16.2 16.2 0 014.2 5.4a2 2 0 012-2z" />
  </Svg>
)

export const MailIcon = (p) => (
  <Svg {...p}>
    <rect x="2.8" y="5.2" width="18.4" height="13.6" rx="2.2" />
    <path d="M3.6 6.6L12 13l8.4-6.4" />
  </Svg>
)

export const PinIcon = (p) => (
  <Svg {...p}>
    <path d="M12 21c4-4.6 6-8 6-11a6 6 0 10-12 0c0 3 2 6.4 6 11z" />
    <circle cx="12" cy="10" r="2.3" />
  </Svg>
)

export const WhatsAppIcon = (p) => (
  <Svg {...p}>
    <path d="M3.6 20.4l1.3-4A8.2 8.2 0 1112 20.2a8.2 8.2 0 01-4.1-1.1l-4.3 1.3z" />
    <path d="M9.1 8.3c0 3 2.5 5.6 5.6 5.6.6 0 1.1-.5 1.1-1.1l-1.6-1-.9.7a5 5 0 01-2.4-2.4l.7-.9-1-1.6c-.7 0-1.5.6-1.5 1.2z" />
  </Svg>
)

export const LinkedInIcon = (p) => (
  <Svg {...p}>
    <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="3.4" />
    <path d="M7.8 10.2v6.4" />
    <path d="M7.8 7.4v.2" />
    <path d="M11.8 16.6v-3.9a2.4 2.4 0 014.8 0v3.9" />
  </Svg>
)

export const InstagramIcon = (p) => (
  <Svg {...p}>
    <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
    <circle cx="12" cy="12" r="4.1" />
    <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
  </Svg>
)

export const FacebookIcon = (p) => (
  <Svg {...p}>
    <path d="M15.2 3.4h-2.4a3.6 3.6 0 00-3.6 3.6v3H6.6v3.2h2.6v7.4h3.2v-7.4h2.6l.6-3.2h-3.2V7.2c0-.5.4-.9.9-.9h2.3V3.4z" />
  </Svg>
)

export const YouTubeIcon = (p) => (
  <Svg {...p}>
    <rect x="2.6" y="6" width="18.8" height="12" rx="4" />
    <path d="M11 9.6l4.2 2.4L11 14.4z" />
  </Svg>
)
