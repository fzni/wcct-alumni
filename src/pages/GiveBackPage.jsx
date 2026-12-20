import { useState } from 'react'
import { HeartHandshake, GraduationCap, CheckCircle2 } from 'lucide-react'
import { submitGiveBackRequest } from '../lib/dataService'

export default function GiveBackPage() {
  const [form, setForm] = useState({
    request_type: 'donation_offer',
    full_name: '',
    batch_year: '',
    email: '',
    phone: '',
    amount_or_support: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await submitGiveBackRequest(form)
      setDone(true)
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full min-h-[48px] rounded-md border border-[#E5DFD3] px-3.5 py-2.5 text-base text-[#1E242B] bg-white'

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="bg-[#0A192F] text-white rounded-md p-8 sm:p-10 border-t-2 border-t-[#B89347]">
        <div className="inline-flex items-center gap-2 text-[#CCA85C] text-xs font-semibold uppercase tracking-widest mb-2">
          <HeartHandshake className="w-4 h-4" /> Give Back &amp; Cadet Welfare
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold">
          Support Deserving Cadets &amp; Campus Initiatives
        </h1>
        <p className="mt-3 text-base text-slate-200 max-w-2xl leading-relaxed">
          All pledges, fee-support nominations, and endowment inquiries are coordinated directly
          through the Alumni Welfare Committee.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347]">
            <GraduationCap className="w-6 h-6 text-[#B89347] mb-2" />
            <h3 className="font-serif font-bold text-lg text-[#0A192F]">Cadet Fee-Support Fund</h3>
            <p className="mt-2 text-sm text-[#525C68] leading-relaxed">
              Confidential tuition and mess fee assistance for talented cadets facing family
              financial hardship.
            </p>
          </div>
          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347]">
            <HeartHandshake className="w-6 h-6 text-[#B89347] mb-2" />
            <h3 className="font-serif font-bold text-lg text-[#0A192F]">How to Contribute</h3>
            <p className="mt-2 text-sm text-[#525C68] leading-relaxed">
              Submit the inquiry form with your preferred cause. Our Treasurer will share verified
              official bank details and receipts.
            </p>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white rounded-md p-6 sm:p-8 border border-[#E5DFD3] border-t-2 border-t-[#B89347]">
          {done ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
              <h2 className="font-serif text-2xl font-bold text-[#0A192F]">Inquiry Received</h2>
              <p className="text-base text-[#525C68]">
                Thank you. The Welfare Committee will reach out privately with next steps.
              </p>
              <button
                onClick={() => {
                  setDone(false)
                  setForm({
                    request_type: 'donation_offer',
                    full_name: '',
                    batch_year: '',
                    email: '',
                    phone: '',
                    amount_or_support: '',
                    message: '',
                  })
                }}
                className="min-h-[48px] px-5 py-2.5 rounded-md bg-[#0A192F] text-white text-sm font-semibold"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#0A192F]">
                Donation Offer or Fee-Support Request
              </h2>

              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                  Inquiry Type *
                </label>
                <select
                  value={form.request_type}
                  onChange={(e) => setForm({ ...form, request_type: e.target.value })}
                  className={inputClass}
                >
                  <option value="donation_offer">I want to Contribute / Sponsor a Cadet</option>
                  <option value="fee_support">Request / Nominate for Cadet Fee Support</option>
                  <option value="general">General Give-Back Inquiry</option>
                </select>
              </div>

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
                    Batch Year (if applicable)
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
                  <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                    Phone / WhatsApp
                  </label>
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
                  Support Scope / Pledge Note
                </label>
                <input
                  type="text"
                  value={form.amount_or_support}
                  onChange={(e) => setForm({ ...form, amount_or_support: e.target.value })}
                  placeholder="e.g. 1 Semester Tuition / General Endowment"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                  Details / Message *
                </label>
                <textarea
                  required
                  rows={3}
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
                {submitting ? 'Submitting...' : 'Submit Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
