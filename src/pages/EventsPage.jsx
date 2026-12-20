import { useEffect, useState } from 'react'
import { Calendar, MapPin, CheckCircle2, X } from 'lucide-react'
import { getEvents, submitEventRsvp } from '../lib/dataService'

export default function EventsPage() {
  const [events, setEvents] = useState([])
  const [rsvpEvent, setRsvpEvent] = useState(null)
  const [form, setForm] = useState({
    full_name: '',
    batch_year: '',
    email: '',
    phone: '',
    guests_count: 1,
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    getEvents().then(setEvents).catch(() => {})
  }, [])

  const now = new Date()
  const upcoming = events.filter((e) => new Date(e.event_date) >= now)
  const past = events.filter((e) => new Date(e.event_date) < now)
  const bannerEvent = upcoming.find((e) => e.is_featured) || upcoming[0]

  async function handleRsvp(e) {
    e.preventDefault()
    if (!rsvpEvent) return
    setSubmitting(true)
    try {
      await submitEventRsvp({
        event_id: rsvpEvent.id,
        ...form,
        guests_count: Number(form.guests_count) || 1,
      })
      setDone(true)
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full min-h-[48px] rounded-md border border-[#E5DFD3] px-3.5 py-2 text-base text-[#1E242B] bg-white'

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A192F]">
          Events &amp; Reunions
        </h1>
        <div className="w-12 h-0.5 bg-[#B89347] my-3" />
        <p className="text-base text-[#525C68]">
          Join upcoming campus homecomings, chapter meetups, and career summits.
        </p>
      </div>

      {/* Flagship Banner */}
      {bannerEvent && (
        <div className="bg-[#0A192F] text-white rounded-md overflow-hidden border border-[#B89347]/50 grid grid-cols-1 md:grid-cols-3">
          {bannerEvent.banner_url && (
            <img
              src={bannerEvent.banner_url}
              alt={bannerEvent.title}
              className="w-full h-56 md:h-full object-cover"
            />
          )}
          <div className="md:col-span-2 p-6 sm:p-9 flex flex-col justify-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#CCA85C]">
              Flagship Homecoming
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-2">
              {bannerEvent.title}
            </h2>
            <p className="mt-3 text-base text-slate-200 leading-relaxed">
              {bannerEvent.description || bannerEvent.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-5 text-sm text-[#F5EFE0]">
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#B89347]" />
                {new Date(bannerEvent.event_date).toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#B89347]" />
                {bannerEvent.location}
              </span>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => {
                  setDone(false)
                  setRsvpEvent(bannerEvent)
                }}
                className="min-h-[48px] px-6 py-2.5 rounded-md bg-[#B89347] hover:bg-[#9E7C37] text-white font-semibold text-base transition"
              >
                RSVP for This Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Events */}
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#0A192F]">Upcoming Events</h2>
        <div className="w-12 h-0.5 bg-[#B89347] mt-2 mb-6" />
        {upcoming.length === 0 ? (
          <p className="text-base text-[#525C68]">No upcoming events scheduled at the moment.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcoming.map((ev) => (
              <div
                key={ev.id}
                className="bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347] flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded bg-[#F5EFE0] text-[#9E7C37]">
                    {ev.category}
                  </span>
                  <h3 className="mt-3 font-serif font-bold text-xl text-[#0A192F]">{ev.title}</h3>
                  <p className="mt-2 text-sm text-[#525C68] leading-relaxed">{ev.summary}</p>
                  <div className="mt-4 space-y-1.5 text-sm text-[#1E242B]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#B89347]" />
                      {new Date(ev.event_date).toLocaleString('en-US', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#B89347]" />
                      {ev.location}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDone(false)
                    setRsvpEvent(ev)
                  }}
                  className="mt-5 w-full min-h-[48px] py-2.5 rounded-md bg-[#0A192F] hover:bg-[#122847] text-white text-sm font-semibold transition"
                >
                  RSVP Now
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Events */}
      {past.length > 0 && (
        <div>
          <h2 className="font-serif text-xl font-bold text-[#0A192F]">Past Events Archive</h2>
          <div className="w-12 h-0.5 bg-[#B89347] mt-2 mb-5" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {past.map((ev) => (
              <div
                key={ev.id}
                className="bg-white rounded-md p-5 border border-[#E5DFD3]"
              >
                <div className="text-xs text-[#525C68]">
                  {new Date(ev.event_date).toLocaleDateString()} • {ev.location}
                </div>
                <h3 className="mt-1 font-serif font-bold text-base text-[#0A192F]">{ev.title}</h3>
                <p className="mt-1.5 text-sm text-[#525C68]">{ev.summary}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RSVP Modal */}
      {rsvpEvent && (
        <div className="fixed inset-0 z-50 bg-[#06101E]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-md max-w-md w-full overflow-hidden shadow-2xl border border-[#E5DFD3]">
            <div className="bg-[#0A192F] text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#B89347]">
              <h3 className="font-serif font-bold text-base truncate pr-3">
                RSVP: {rsvpEvent.title}
              </h3>
              <button onClick={() => setRsvpEvent(null)} className="text-slate-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              {done ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
                  <h4 className="font-serif font-bold text-xl text-[#0A192F]">RSVP Confirmed</h4>
                  <p className="text-sm text-[#525C68]">
                    We have recorded your attendance for {rsvpEvent.title}.
                  </p>
                  <button
                    onClick={() => setRsvpEvent(null)}
                    className="min-h-[48px] px-6 py-2.5 bg-[#0A192F] text-white rounded-md text-sm font-semibold"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRsvp} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.full_name}
                      onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                        Batch Year *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.batch_year}
                        onChange={(e) => setForm({ ...form, batch_year: e.target.value })}
                        placeholder="e.g. 2010"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                        Total Attendees
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={form.guests_count}
                        onChange={(e) => setForm({ ...form, guests_count: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="text"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                      Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full rounded-md border border-[#E5DFD3] px-3.5 py-2 text-base"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full min-h-[48px] py-2.5 bg-[#B89347] hover:bg-[#9E7C37] text-white rounded-md text-base font-semibold"
                  >
                    {submitting ? 'Submitting...' : 'Confirm RSVP'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
