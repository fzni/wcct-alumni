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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-navy-900">
            Announcements &amp; Notices
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Official bulletins from the WCCT Alumni Association Executive Committee.
          </p>
        </div>
        <a
          href={WHATSAPP_CHANNEL_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold shrink-0 transition"
        >
          <MessageCircle className="w-4 h-4" /> Follow WhatsApp Channel
        </a>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide px-2.5 py-0.5 rounded bg-gold-100 text-navy-900">
                  {item.category}
                </span>
                {item.is_pinned && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-gold-600">
                    <Pin className="w-3.5 h-3.5" /> Pinned
                  </span>
                )}
              </div>
              <span className="text-xs text-slate-500">
                {new Date(item.published_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>
            <h2 className="font-semibold text-lg text-navy-900 flex items-start gap-2">
              <Bell className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
              <span>{item.title}</span>
            </h2>
            <p className="mt-2.5 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {item.content}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
