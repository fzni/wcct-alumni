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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Header */}
      <div className="border-b border-[#E5DFD3] pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7C37] mb-2">
            About the Association
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A192F]">
            WCCT Cadet College Alumni Association
          </h1>
          <div className="w-12 h-0.5 bg-[#B89347] my-4" />
          <p className="text-[#525C68] leading-relaxed text-base">
            Founded to preserve the enduring spirit of honour, discipline, and brotherhood instilled
            at WAPDA Cadet College Tarbela, the Association serves as the official bridge between
            generations of Old Boys, current cadets, and the college administration.
          </p>
        </div>
        <div className="lg:col-span-5">
          <img
            src="/images/wcct-campus-2.jpg"
            alt="WCCT Campus"
            className="w-full h-60 object-cover rounded-md border border-[#E5DFD3]"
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
          <div
            key={p.title}
            className="bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347]"
          >
            <h3 className="font-serif font-bold text-lg text-[#0A192F]">{p.title}</h3>
            <p className="mt-2.5 text-sm text-[#525C68] leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Executive Committee */}
      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0A192F]">
          Executive Committee &amp; Representatives
        </h2>
        <div className="w-12 h-0.5 bg-[#B89347] mt-2 mb-3" />
        <p className="text-base text-[#525C68] mb-6">
          Elected alumni representatives coordinating chapters, verification, and annual reunions.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {committee.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347] text-center flex flex-col items-center hover:shadow-md transition"
            >
              <Avatar name={m.full_name} photoUrl={m.photo_url} size="lg" />
              <h3 className="mt-3.5 font-semibold text-base text-[#0A192F]">{m.full_name}</h3>
              <span className="text-xs font-semibold text-[#9E7C37] mt-1">{m.role_title}</span>
              <span className="text-xs text-[#525C68] mt-0.5">Batch {m.batch_year}</span>
              <p className="mt-3 text-sm text-[#525C68] leading-relaxed">{m.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How to Join */}
      <div className="bg-white rounded-md p-6 sm:p-8 border border-[#E5DFD3] border-t-2 border-t-[#B89347] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0A192F]">How to Join</h2>
          <div className="w-12 h-0.5 bg-[#B89347] my-2.5" />
          <ol className="mt-3 space-y-2 text-base text-[#1E242B] list-decimal list-inside">
            <li>Submit the Alumni Registration form with your Batch and Wing details.</li>
            <li>Choose your privacy preferences (phone/email remain hidden by default).</li>
            <li>Our Batch Coordinators verify your record within 24–48 hours.</li>
          </ol>
        </div>
        <Link
          to="/register"
          className="min-h-[48px] shrink-0 px-6 py-3 rounded-md bg-[#0A192F] hover:bg-[#122847] text-white font-semibold text-base inline-flex items-center justify-center transition"
        >
          Register Now
        </Link>
      </div>
    </div>
  )
}
