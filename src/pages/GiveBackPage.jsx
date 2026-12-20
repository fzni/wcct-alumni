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

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="bg-navy-900 text-white rounded-2xl p-8 sm:p-10 border border-gold-500/30">
        <div className="inline-flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <HeartHandshake className="w-4 h-4" /> Give Back &amp; Cadet Welfare
        </div>
        <h1 className="font-serif text-3xl font-bold">
          Support Deserving Cadets &amp; Campus Initiatives
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
          In Phase 1, all pledges, fee-support nominations, and endowment inquiries are coordinated
          directly through the Alumni Welfare Committee (no automated online card processing).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <GraduationCap className="w-6 h-6 text-gold-600 mb-2" />
            <h3 className="font-semibold text-navy-900">Cadet Fee-Support Fund</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Confidential tuition and mess fee assistance for talented cadets facing family
              financial hardship.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <HeartHandshake className="w-6 h-6 text-gold-600 mb-2" />
            <h3 className="font-semibold text-navy-900">How to Contribute</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Submit the inquiry form with your preferred cause (full cadet sponsorship, lab
              equipment, or general welfare). Our Treasurer will share verified official bank
              details and receipts.
            </p>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs">
          {done ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="font-serif text-xl font-bold text-navy-900">Inquiry Received</h2>
              <p className="text-sm text-slate-600">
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
                className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-medium"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-xl font-bold text-navy-900">
                Donation Offer or Fee-Support Request
              </h2>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Inquiry Type *
                </label>
                <select
                  value={form.request_type}
                  onChange={(e) => setForm({ ...form, request_type: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
                >
                  <option value="donation_offer">I want to Contribute / Sponsor a Cadet</option>
                  <option value="fee_support">Request / Nominate for Cadet Fee Support</option>
                  <option value="general">General Give-Back Inquiry</option>
                </select>
              </div>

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
                    Batch Year (if applicable)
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
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Support Scope / Pledge Note
                </label>
                <input
                  type="text"
                  value={form.amount_or_support}
                  onChange={(e) => setForm({ ...form, amount_or_support: e.target.value })}
                  placeholder="e.g. 1 Semester Tuition / General Endowment"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Details / Message *
                </label>
                <textarea
                  required
                  rows={3}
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
                {submitting ? 'Submitting...' : 'Submit Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
