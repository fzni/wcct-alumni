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

  const inputClass =
    'w-full min-h-[48px] rounded-md border border-[#E5DFD3] px-3.5 py-2.5 text-base text-[#1E242B] bg-white'

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A192F]">
          Contact Secretariat
        </h1>
        <div className="w-12 h-0.5 bg-[#B89347] my-3" />
        <p className="text-base text-[#525C68]">
          Reach the WCCT Alumni Association office for verification, chapter coordination, or
          general inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347] space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#B89347] shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-base text-[#0A192F]">
                  Alumni Secretariat Office
                </h3>
                <p className="text-sm text-[#525C68] mt-0.5">
                  Old Boys Wing, WAPDA Cadet College Tarbela
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#B89347] shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-base text-[#0A192F]">Official Email</h3>
                <p className="text-sm text-[#525C68] mt-0.5">secretariat@wcctalumni.org</p>
              </div>
            </div>
          </div>

          <div className="bg-[#0A192F] text-white rounded-md p-6 border border-[#B89347]/50">
            <h3 className="font-serif font-bold text-lg">Official WhatsApp Channel</h3>
            <p className="text-sm text-slate-300 mt-1.5">
              Receive verified reunion announcements and urgent alumni alerts directly on WhatsApp.
            </p>
            <a
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 min-h-[48px] px-5 py-2.5 rounded-md bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold inline-flex items-center gap-2 transition"
            >
              <MessageCircle className="w-4 h-4" /> Join Channel
            </a>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white rounded-md p-6 sm:p-8 border border-[#E5DFD3] border-t-2 border-t-[#B89347]">
          {done ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
              <h2 className="font-serif text-2xl font-bold text-[#0A192F]">Message Sent</h2>
              <p className="text-base text-[#525C68]">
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
                className="min-h-[48px] px-5 py-2.5 rounded-md bg-[#0A192F] text-white text-sm font-semibold"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#0A192F]">Send a Message</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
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
                <div>
                  <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                    Batch Year
                  </label>
                  <input
                    type="text"
                    value={form.batch_year}
                    onChange={(e) => setForm({ ...form, batch_year: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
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
                  <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">Phone</label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                  Subject *
                </label>
                <input
                  required
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-md border border-[#E5DFD3] px-3.5 py-2.5 text-base text-[#1E242B]"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] py-3 rounded-md bg-[#B89347] hover:bg-[#9E7C37] text-white font-semibold text-base transition"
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
