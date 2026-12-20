import { useEffect, useState } from 'react'
import { Bell, Pin, MessageCircle } from 'lucide-react'
import { getAnnouncements } from '../lib/dataService'
import { WHATSAPP_CHANNEL_URL } from '../data/seedData'

export default function AnnouncementsPage() {
  const [items, setItems] = useState([])

  useEffect(() => {
    getAnnouncements().then(setItems).catch(() => {})
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A192F]">
            Announcements &amp; Notices
          </h1>
          <div className="w-12 h-0.5 bg-[#B89347] my-3" />
          <p className="text-base text-[#525C68]">
            Official bulletins from the WCCT Alumni Association Executive Committee.
          </p>
        </div>
        <a
          href={WHATSAPP_CHANNEL_URL}
          target="_blank"
          rel="noreferrer"
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold shrink-0 transition"
        >
          <MessageCircle className="w-4 h-4" /> Follow WhatsApp Channel
        </a>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide px-2.5 py-0.5 rounded bg-[#F5EFE0] text-[#9E7C37]">
                  {item.category}
                </span>
                {item.is_pinned && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E7C37]">
                    <Pin className="w-3.5 h-3.5" /> Pinned
                  </span>
                )}
              </div>
              <span className="text-xs text-[#525C68]">
                {new Date(item.published_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>
            <h2 className="font-serif font-bold text-lg text-[#0A192F] flex items-start gap-2.5">
              <Bell className="w-5 h-5 text-[#B89347] shrink-0 mt-1" />
              <span>{item.title}</span>
            </h2>
            <p className="mt-2.5 text-base text-[#525C68] leading-relaxed whitespace-pre-line">
              {item.content}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
