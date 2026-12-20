import { useState } from 'react'
import { Mail, MapPin, MessageCircle, CheckCircle2 } from 'lucide-react'
import { WHATSAPP_CHANNEL_URL } from '../data/seedData'
import { submitContactMessage } from '../lib/dataService'

export default function ContactPage() {
  const [form, setForm] = useState({
    full_name: '',
    batch_year: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await submitContactMessage(form)
      setDone(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <h1 className="font-serif text-3xl font-bold text-navy-900">Contact Secretariat</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Reach the WCCT Alumni Association office for verification, chapter coordination, or
          general inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm text-navy-900">Alumni Secretariat Office</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Old Boys Wing, WCCT Cadet College Campus
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm text-navy-900">Official Email</h3>
                <p className="text-xs text-slate-600 mt-0.5">secretariat@wcctalumni.org</p>
              </div>
            </div>
          </div>

          <div className="bg-navy-900 text-white rounded-2xl p-5 border border-gold-500/30">
            <h3 className="font-semibold text-sm">Official WhatsApp Channel</h3>
            <p className="text-xs text-slate-300 mt-1">
              Get verified reunion announcements and urgent alumni alerts directly on WhatsApp.
            </p>
            <a
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold transition"
            >
              <MessageCircle className="w-4 h-4" /> Join Channel
            </a>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs">
          {done ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="font-serif text-xl font-bold text-navy-900">Message Sent</h2>
              <p className="text-sm text-slate-600">
                Thank you for writing to us. A committee representative will respond shortly.
              </p>
              <button
                onClick={() => {
                  setDone(false)
                  setForm({
                    full_name: '',
                    batch_year: '',
                    email: '',
                    phone: '',
                    subject: '',
                    message: '',
                  })
                }}
                className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-medium"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-xl font-bold text-navy-900">Send a Message</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Batch Year
                  </label>
                  <input
                    type="text"
                    value={form.batch_year}
                    onChange={(e) => setForm({ ...form, batch_year: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Subject *
                </label>
                <input
                  required
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm transition"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
