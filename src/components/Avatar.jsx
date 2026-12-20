export function getInitials(name = '') {
  const parts = String(name)
    .replace(/^(Brig\.|Dr\.|Engr\.|Maj\.|Capt\.|Ch\.)\s+/i, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (parts.length === 0) return 'WC'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function Avatar({ name, photoUrl, size = 'md' }) {
  const sizeClasses = {
    sm: 'h-10 w-10 text-xs',
    md: 'h-14 w-14 text-base',
    lg: 'h-20 w-20 text-xl',
  }

  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={name}
        className={`${sizeClasses[size] || sizeClasses.md} rounded-full object-cover border-2 border-[#B89347]/50 group-hover:border-[#B89347] transition shrink-0 bg-[#0A192F]`}
      />
    )
  }

  return (
    <div
      className={`${sizeClasses[size] || sizeClasses.md} rounded-full bg-[#0A192F] text-[#CCA85C] font-serif font-semibold flex items-center justify-center border-2 border-[#B89347]/50 group-hover:border-[#B89347] transition shrink-0 tracking-wide`}
      aria-label={name}
    >
      {getInitials(name)}
    </div>
  )
}
