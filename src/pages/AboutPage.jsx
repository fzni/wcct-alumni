import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getCommittee } from '../lib/dataService'
import Avatar from '../components/Avatar'

export default function AboutPage() {
  const [committee, setCommittee] = useState([])

  useEffect(() => {
    getCommittee().then(setCommittee).catch(() => {})
  }, [])

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-600 mb-2">
            About the Association
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
            WCCT Cadet College Alumni Association
          </h1>
          <p className="mt-4 text-slate-600 leading-relaxed text-sm sm:text-base">
            Founded to preserve the enduring spirit of honour, discipline, and brotherhood instilled
            at WAPDA Cadet College Tarbela, the Association serves as the official bridge between
            generations of Old Boys, current cadets, and the college administration.
          </p>
        </div>
        <div className="lg:col-span-5">
          <img
            src="/images/wcct-campus-2.jpg"
            alt="WCCT Campus"
            className="w-full h-56 object-cover rounded-xl border border-slate-200"
          />
        </div>
      </div>

      {/* Mission Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: 'Global Alumni Registry',
            desc: 'Maintain an accurate, privacy-respecting directory of alumni across Pakistan, the Middle East, Europe, and North America.',
          },
          {
            title: 'Cadet Mentorship',
            desc: 'Guide graduating cadets and young alumni in Armed Forces, Engineering, Software, Medicine, Agriculture, and global scholarships.',
          },
          {
            title: 'Welfare & Give Back',
            desc: 'Coordinate confidential fee-support scholarships, campus initiatives, and emergency alumni family assistance.',
          },
        ].map((p) => (
          <div key={p.title} className="bg-white rounded-xl p-6 border border-slate-200">
            <h3 className="font-semibold text-base text-navy-900">{p.title}</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Executive Committee */}
      <div>
        <h2 className="font-serif text-2xl font-bold text-navy-900">
          Executive Committee &amp; Representatives
        </h2>
        <p className="text-sm text-slate-600 mt-1 mb-6">
          Elected alumni representatives coordinating chapters, verification, and annual reunions.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {committee.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-xl p-5 border border-slate-200 text-center flex flex-col items-center"
            >
              <Avatar name={m.full_name} photoUrl={m.photo_url} size="lg" />
              <h3 className="mt-3 font-semibold text-sm text-navy-900">{m.full_name}</h3>
              <span className="text-xs font-medium text-gold-600 mt-0.5">{m.role_title}</span>
              <span className="text-xs text-slate-500 mt-0.5">Batch {m.batch_year}</span>
              <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">{m.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How to Join */}
      <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-xl font-bold text-navy-900">How to Join</h2>
          <ol className="mt-2.5 space-y-1.5 text-sm text-slate-600 list-decimal list-inside">
            <li>Submit the Alumni Registration form with your Batch and Wing details.</li>
            <li>Choose your privacy preferences (phone/email remain hidden by default).</li>
            <li>Our Batch Coordinators verify your record within 24–48 hours.</li>
          </ol>
        </div>
        <Link
          to="/register"
          className="shrink-0 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white font-medium text-sm transition"
        >
          Register Now
        </Link>
      </div>
    </div>
  )
}
