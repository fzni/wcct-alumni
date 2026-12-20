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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <h1 className="font-serif text-3xl font-bold text-navy-900">Events &amp; Reunions</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Join upcoming campus homecomings, chapter meetups, and career summits.
        </p>
      </div>

      {/* October Alumni Week Banner */}
      {bannerEvent && (
        <div className="bg-navy-900 text-white rounded-2xl overflow-hidden border border-gold-500/40 shadow-lg grid grid-cols-1 md:grid-cols-3">
          {bannerEvent.banner_url && (
            <img
              src={bannerEvent.banner_url}
              alt={bannerEvent.title}
              className="w-full h-56 md:h-full object-cover"
            />
          )}
          <div className="md:col-span-2 p-6 sm:p-8 flex flex-col justify-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-400">
              Flagship Homecoming
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
              {bannerEvent.title}
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {bannerEvent.description || bannerEvent.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-gold-100">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gold-400" />
                {new Date(bannerEvent.event_date).toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-gold-400" />
                {bannerEvent.location}
              </span>
            </div>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => {
                  setDone(false)
                  setRsvpEvent(bannerEvent)
                }}
                className="px-5 py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm transition"
              >
                RSVP for This Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Events */}
      <div>
        <h2 className="font-serif text-2xl font-bold text-navy-900 mb-4">Upcoming Events</h2>
        {upcoming.length === 0 ? (
          <p className="text-sm text-slate-500">No upcoming events scheduled at the moment.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {upcoming.map((ev) => (
              <div
                key={ev.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wide px-2.5 py-0.5 rounded bg-gold-100 text-navy-900">
                    {ev.category}
                  </span>
                  <h3 className="mt-2 font-semibold text-lg text-navy-900">{ev.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{ev.summary}</p>
                  <div className="mt-3 space-y-1 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gold-600" />
                      {new Date(ev.event_date).toLocaleString('en-US', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold-600" />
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
                  className="mt-4 w-full py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-medium transition"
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
          <h2 className="font-serif text-xl font-bold text-navy-900 mb-4">Past Events Archive</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {past.map((ev) => (
              <div
                key={ev.id}
                className="bg-white rounded-xl p-5 border border-slate-200 opacity-90"
              >
                <div className="text-xs text-slate-500">
                  {new Date(ev.event_date).toLocaleDateString()} • {ev.location}
                </div>
                <h3 className="mt-1 font-semibold text-base text-navy-900">{ev.title}</h3>
                <p className="mt-1.5 text-xs text-slate-600">{ev.summary}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RSVP Modal */}
      {rsvpEvent && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="bg-navy-900 text-white px-5 py-4 flex items-center justify-between">
              <h3 className="font-semibold text-base truncate pr-3">RSVP: {rsvpEvent.title}</h3>
              <button onClick={() => setRsvpEvent(null)} className="text-slate-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5">
              {done ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="font-semibold text-lg text-navy-900">RSVP Confirmed!</h4>
                  <p className="text-sm text-slate-600">
                    We have recorded your attendance for {rsvpEvent.title}.
                  </p>
                  <button
                    onClick={() => setRsvpEvent(null)}
                    className="px-5 py-2 bg-navy-900 text-white rounded-lg text-sm font-medium"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRsvp} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.full_name}
                      onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Batch Year *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.batch_year}
                        onChange={(e) => setForm({ ...form, batch_year: e.target.value })}
                        placeholder="e.g. 2010"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Total Attendees
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={form.guests_count}
                        onChange={(e) => setForm({ ...form, guests_count: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="text"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 bg-navy-900 text-white rounded-lg text-sm font-semibold hover:bg-navy-800"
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
