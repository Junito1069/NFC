export default function BrandIcon({ name, size = 18 }) {
  if (name === 'instagram') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.8" r="1.2" fill="currentColor" />
      </svg>
    )
  }

  if (name === 'tiktok') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M14 3v11.2a4.2 4.2 0 1 1-3.1-4.05M14 3c.4 2.7 2.1 4.3 5 4.6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (name === 'whatsapp') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8.2 7.8c.3-.4.5-.4.8-.4h.4c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .6.6 1 1.3 1.7 2.3 2.3.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.2.1.3.3.3.5 0 .4-.2 1.1-.6 1.4-.5.4-1.1.6-1.8.5-1.1-.2-2.5-.9-3.8-2.1-1.2-1.1-2-2.5-2.3-3.5-.3-1 .1-2 .4-2.5Z" fill="currentColor" />
      </svg>
    )
  }

  return null
}
