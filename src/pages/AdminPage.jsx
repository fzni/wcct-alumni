import { useEffect, useMemo, useState } from 'react'
import {
  LayoutDashboard,
  UserCheck,
  Users,
  FileSpreadsheet,
  Calendar,
  Bell,
  Award,
  Images,
  Inbox,
  LogOut,
  Check,
  X,
  Edit3,
  Eye,
  EyeOff,
  Trash2,
  Download,
  Upload,
  Plus,
  Shield,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import {
  bulkImportAlumni,
  createAlumniAdmin,
  deleteAchievement,
  deleteAlumni,
  deleteAnnouncement,
  deleteEvent,
  deleteGalleryItem,
  getAchievements,
  getAllAlumniAdmin,
  getAnnouncements,
  getContactMessages,
  getEventRsvps,
  getEvents,
  getGallery,
  getGiveBackRequests,
  getMentoringRequests,
  updateAlumni,
  updateContactStatus,
  updateGiveBackStatus,
  updateMentoringStatus,
  upsertAchievement,
  upsertAnnouncement,
  upsertEvent,
  upsertGalleryItem,
} from '../lib/dataService'
import {
  downloadImportTemplate,
  exportAlumniToExcel,
  parseSpreadsheetFile,
} from '../lib/excelUtils'
import { PROFESSIONS } from '../data/seedData'

const ROLE_TABS = {
  super_admin: [
    'overview',
    'approvals',
    'directory',
    'excel',
    'events',
    'announcements',
    'achievements',
    'gallery',
    'requests',
    'roles',
  ],
  data_manager: ['overview', 'approvals', 'directory', 'excel', 'requests'],
  editor: ['overview', 'events', 'announcements', 'achievements', 'gallery', 'requests'],
}

export default function AdminPage() {
  const { user, role, loading, isSupabaseConfigured, signIn, signInDemo, signOut } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')

  const [tab, setTab] = useState('overview')
  const [alumni, setAlumni] = useState([])
  const [events, setEvents] = useState([])
  const [rsvps, setRsvps] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const [achievements, setAchievements] = useState([])
  const [gallery, setGallery] = useState([])
  const [giveBack, setGiveBack] = useState([])
  const [mentoring, setMentoring] = useState([])
  const [contacts, setContacts] = useState([])

  const [editingAlum, setEditingAlum] = useState(null)
  const [importReport, setImportReport] = useState(null)
  const [importing, setImporting] = useState(false)

  const [newEvent, setNewEvent] = useState({
    title: '',
    event_date: '',
    location: '',
    category: 'Reunion',
    summary: '',
    is_featured: false,
    is_published: true,
  })
  const [newAnn, setNewAnn] = useState({
    title: '',
    category: 'General',
    content: '',
    is_pinned: false,
    is_published: true,
  })
  const [newAch, setNewAch] = useState({
    title: '',
    alumni_name: '',
    batch_year: '',
    category: 'Leadership',
    summary: '',
    story: '',
    image_url: '',
    is_featured: true,
    is_published: true,
  })
  const [newGal, setNewGal] = useState({
    title: '',
    album: 'Campus',
    caption: '',
    image_url: '',
    batch_year: '',
    is_published: true,
  })

  async function loadAll() {
    const [al, ev, rs, an, ac, ga, gb, me, co] = await Promise.all([
      getAllAlumniAdmin(),
      getEvents(true),
      getEventRsvps(),
      getAnnouncements(true),
      getAchievements(true),
      getGallery(true),
      getGiveBackRequests(),
      getMentoringRequests(),
      getContactMessages(),
    ])
    setAlumni(al)
    setEvents(ev)
    setRsvps(rs)
    setAnnouncements(an)
    setAchievements(ac)
    setGallery(ga)
    setGiveBack(gb)
    setMentoring(me)
    setContacts(co)
  }

  useEffect(() => {
    if (user && role) {
      loadAll().catch(() => {})
    }
  }, [user, role])

  const allowedTabs = useMemo(() => ROLE_TABS[role] || ['overview'], [role])

  useEffect(() => {
    if (role && !allowedTabs.includes(tab)) {
      setTab(allowedTabs[0])
    }
  }, [role, allowedTabs, tab])

  const inputClass =
    'w-full min-h-[48px] rounded-md border border-[#E5DFD3] px-3.5 py-2 text-base text-[#1E242B] bg-white'

  if (loading) {
    return <div className="py-20 text-center text-base text-[#525C68]">Checking session...</div>
  }

  if (!user || !role) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-md p-7 border border-[#E5DFD3] border-t-2 border-t-[#B89347] space-y-5">
          <div className="text-center">
            <div className="w-12 h-12 rounded-md bg-[#0A192F] text-[#CCA85C] flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-[#0A192F]">Admin Portal</h1>
            <p className="text-sm text-[#525C68] mt-1">
              Sign in to review registrations, manage the directory, and post updates.
            </p>
          </div>

          {isSupabaseConfigured ? (
            <form
              onSubmit={async (e) => {
                e.preventDefault()
                setAuthError('')
                try {
                  await signIn(email, password)
                } catch (err) {
                  setAuthError(err.message || 'Sign in failed.')
                }
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                  Admin Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                  Password
                </label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </div>
              {authError && <p className="text-sm text-red-700">{authError}</p>}
              <button
                type="submit"
                className="w-full min-h-[48px] py-2.5 rounded-md bg-[#0A192F] text-white text-base font-semibold hover:bg-[#122847]"
              >
                Sign In
              </button>
            </form>
          ) : (
            <div className="space-y-3">
              <div className="text-sm bg-[#F5EFE0] text-[#0A192F] p-3.5 rounded-md border border-[#B89347]/40">
                <strong>Demo Mode:</strong> Choose a role below to preview the Admin Panel.
              </div>
              <button
                type="button"
                onClick={() => signInDemo('super_admin')}
                className="w-full min-h-[48px] py-2.5 rounded-md bg-[#0A192F] hover:bg-[#122847] text-white text-sm font-semibold"
              >
                Enter as Super Admin (Full Access)
              </button>
              <button
                type="button"
                onClick={() => signInDemo('data_manager')}
                className="w-full min-h-[48px] py-2.5 rounded-md bg-[#FAF8F4] hover:bg-[#F5EFE0] border border-[#E5DFD3] text-[#0A192F] text-sm font-semibold"
              >
                Enter as Data Manager (Directory &amp; Excel)
              </button>
              <button
                type="button"
                onClick={() => signInDemo('editor')}
                className="w-full min-h-[48px] py-2.5 rounded-md bg-[#FAF8F4] hover:bg-[#F5EFE0] border border-[#E5DFD3] text-[#0A192F] text-sm font-semibold"
              >
                Enter as Editor (Events &amp; Notices)
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  const pendingList = alumni.filter((a) => a.status === 'pending')
  const unverifiedCount = alumni.filter(
    (a) => !a.is_verified || a.status === 'draft' || a.status === 'hidden'
  ).length
  const upcomingEventsCount = events.filter((e) => new Date(e.event_date) >= new Date()).length

  const NAV_ITEMS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'approvals', label: `Pending Approvals (${pendingList.length})`, icon: UserCheck },
    { id: 'directory', label: 'All Alumni', icon: Users },
    { id: 'excel', label: 'Import Excel', icon: FileSpreadsheet },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'announcements', label: 'Announcements', icon: Bell },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'gallery', label: 'Gallery', icon: Images },
    { id: 'requests', label: 'Requests', icon: Inbox },
    { id: 'roles', label: 'Roles', icon: Shield },
  ].filter((n) => allowedTabs.includes(n.id))

  async function handleExcelUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setImporting(true)
    setImportReport(null)
    try {
      const rows = await parseSpreadsheetFile(file)
      const summary = await bulkImportAlumni(rows)
      setImportReport(summary)
      await loadAll()
    } catch (err) {
      setImportReport({ added: 0, skipped: 0, errors: [err.message || 'Parse error'] })
    } finally {
      setImporting(false)
      e.target.value = ''
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Top Bar */}
      <div className="bg-[#0A192F] text-white rounded-md p-6 mb-6 border-t-2 border-t-[#B89347] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#CCA85C] font-semibold">
            Role: {role.replace('_', ' ')} {!isSupabaseConfigured && '• Demo Mode'}
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
            WCCT Alumni Admin Panel
          </h1>
        </div>
        <button
          onClick={signOut}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 text-sm font-semibold text-white self-start sm:self-auto"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      {/* Plain-English Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition ${
                tab === item.id
                  ? 'bg-[#0A192F] text-white'
                  : 'bg-white border border-[#E5DFD3] text-[#1E242B] hover:border-[#B89347]'
              }`}
            >
              <Icon className="w-4 h-4" /> {item.label}
            </button>
          )
        })}
      </div>

      {/* OVERVIEW */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Pending Approvals', value: pendingList.length, tone: 'text-amber-700' },
            { label: 'Total Alumni', value: alumni.length, tone: 'text-[#0A192F]' },
            { label: 'Hidden / Unverified', value: unverifiedCount, tone: 'text-[#525C68]' },
            { label: 'Upcoming Events', value: upcomingEventsCount, tone: 'text-emerald-700' },
          ].map((c) => (
            <div
              key={c.label}
              className="bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347]"
            >
              <div className={`text-3xl font-serif font-bold ${c.tone}`}>{c.value}</div>
              <div className="text-sm font-medium text-[#525C68] mt-1">{c.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* PENDING APPROVALS */}
      {tab === 'approvals' && (
        <div className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#0A192F]">
            Pending Approvals ({pendingList.length})
          </h2>
          {pendingList.length === 0 ? (
            <p className="text-base text-[#525C68]">All registrations have been reviewed.</p>
          ) : (
            <div className="space-y-4">
              {pendingList.map((a) => (
                <div
                  key={a.id}
                  className="p-5 rounded-md border border-[#E5DFD3] bg-[#FAF8F4] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-serif font-bold text-lg text-[#0A192F]">
                      {a.full_name}
                    </div>
                    <div className="text-sm font-medium text-[#9E7C37] mt-0.5">
                      Batch {a.batch_year} • {a.class_section}
                    </div>
                    <div className="text-sm text-[#1E242B] mt-1">
                      {a.profession} {a.organisation ? `@ ${a.organisation}` : ''} • {a.city},{' '}
                      {a.country}
                    </div>
                    <div className="text-sm text-[#525C68] mt-0.5">
                      Phone: {a.phone || '—'} | Email: {a.email || '—'}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      onClick={async () => {
                        await updateAlumni(a.id, { status: 'approved', is_verified: true })
                        loadAll()
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-md bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold inline-flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" /> Approve
                    </button>
                    <button
                      onClick={() => setEditingAlum(a)}
                      className="min-h-[44px] px-4 py-2 rounded-md bg-white border border-[#E5DFD3] hover:border-[#B89347] text-[#0A192F] text-sm font-semibold inline-flex items-center gap-1.5"
                    >
                      <Edit3 className="w-4 h-4" /> Edit
                    </button>
                    <button
                      onClick={async () => {
                        await updateAlumni(a.id, { status: 'rejected' })
                        loadAll()
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-md bg-red-50 hover:bg-red-100 text-red-700 text-sm font-semibold inline-flex items-center gap-1.5"
                    >
                      <X className="w-4 h-4" /> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ALL ALUMNI */}
      {tab === 'directory' && (
        <div className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">
              All Alumni ({alumni.length})
            </h2>
            <button
              onClick={() =>
                setEditingAlum({
                  isNew: true,
                  full_name: '',
                  batch_year: '',
                  class_section: '',
                  profession: PROFESSIONS[0],
                  organisation: '',
                  designation: '',
                  city: '',
                  country: 'Pakistan',
                  phone: '',
                  email: '',
                  status: 'approved',
                  consent_show_profile: true,
                  consent_show_phone: false,
                  consent_show_email: false,
                  willing_to_mentor: false,
                  is_verified: true,
                })
              }
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0A192F] text-white text-sm font-semibold"
            >
              <Plus className="w-4 h-4" /> Add Alumnus
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[680px]">
              <thead>
                <tr className="border-b border-[#E5DFD3] text-[#525C68] text-xs uppercase">
                  <th className="py-3 pr-3">Name</th>
                  <th className="py-3 pr-3">Batch</th>
                  <th className="py-3 pr-3">Profession</th>
                  <th className="py-3 pr-3">Location</th>
                  <th className="py-3 pr-3">Status</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DFD3]">
                {alumni.map((a) => (
                  <tr key={a.id} className="hover:bg-[#FAF8F4]">
                    <td className="py-3 pr-3 font-semibold text-[#0A192F]">{a.full_name}</td>
                    <td className="py-3 pr-3">{a.batch_year}</td>
                    <td className="py-3 pr-3">{a.profession}</td>
                    <td className="py-3 pr-3">
                      {[a.city, a.country].filter(Boolean).join(', ')}
                    </td>
                    <td className="py-3 pr-3">
                      <span
                        className={`px-2.5 py-1 rounded text-xs font-semibold ${
                          a.status === 'approved'
                            ? 'bg-emerald-50 text-emerald-800'
                            : a.status === 'pending'
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => setEditingAlum(a)}
                        className="min-h-[40px] px-3 py-1.5 rounded-md bg-[#FAF8F4] border border-[#E5DFD3] hover:border-[#B89347] text-[#0A192F] text-xs font-semibold inline-flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={async () => {
                          await updateAlumni(a.id, {
                            status: a.status === 'hidden' ? 'approved' : 'hidden',
                          })
                          loadAll()
                        }}
                        className="min-h-[40px] px-3 py-1.5 rounded-md bg-[#FAF8F4] border border-[#E5DFD3] text-[#1E242B] text-xs font-semibold inline-flex items-center gap-1"
                      >
                        {a.status === 'hidden' ? (
                          <>
                            <Eye className="w-3.5 h-3.5" /> Show
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" /> Hide
                          </>
                        )}
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm(`Delete ${a.full_name}?`)) {
                            await deleteAlumni(a.id)
                            loadAll()
                          }
                        }}
                        className="min-h-[40px] px-3 py-1.5 rounded-md bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* IMPORT EXCEL */}
      {tab === 'excel' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347] space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">
              Import Excel or CSV (.xlsx / .csv)
            </h2>
            <p className="text-sm text-[#525C68] leading-relaxed">
              Columns:{' '}
              <code>
                Name | Batch | Class | Roll No | Profession | Organisation | Designation | City |
                Country | Phone | Email | Photo filename | Public? | Mentor?
              </code>
              . Imported records start as <strong>draft</strong> and skip duplicates matching{' '}
              <code>name + batch + phone</code>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <label className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#0A192F] hover:bg-[#122847] text-white text-sm font-semibold cursor-pointer">
                <Upload className="w-4 h-4" />
                {importing ? 'Importing...' : 'Upload Spreadsheet'}
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleExcelUpload}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={downloadImportTemplate}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-[#E5DFD3] text-[#1E242B] text-sm font-semibold hover:bg-[#FAF8F4]"
              >
                <Download className="w-4 h-4" /> Download Template
              </button>
            </div>

            {importReport && (
              <div className="bg-[#FAF8F4] border border-[#E5DFD3] rounded-md p-4 text-sm space-y-1.5">
                <div className="font-semibold text-[#0A192F]">Import Summary Report</div>
                <div className="text-emerald-700">Added (as draft): {importReport.added}</div>
                <div className="text-amber-700">Skipped (duplicates): {importReport.skipped}</div>
                <div className="text-red-700">Errors: {importReport.errors.length}</div>
                {importReport.errors.map((err, i) => (
                  <div key={i} className="text-red-600">
                    • {err}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347] space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">
              Export Directory (.xlsx)
            </h2>
            <p className="text-sm text-[#525C68] leading-relaxed">
              Download the complete alumni registry ({alumni.length} records) as an Excel
              spreadsheet for offline backups or batch coordinator review.
            </p>
            <button
              type="button"
              onClick={() => exportAlumniToExcel(alumni)}
              className="min-h-[48px] inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#B89347] hover:bg-[#9E7C37] text-white text-sm font-semibold"
            >
              <Download className="w-4 h-4" /> Export All to Excel
            </button>
          </div>
        </div>
      )}

      {/* EVENTS */}
      {tab === 'events' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              await upsertEvent(newEvent)
              setNewEvent({
                title: '',
                event_date: '',
                location: '',
                category: 'Reunion',
                summary: '',
                is_featured: false,
                is_published: true,
              })
              loadAll()
            }}
            className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-4"
          >
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">Add Event</h2>
            <input
              required
              placeholder="Event Title"
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              className={inputClass}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                type="datetime-local"
                value={newEvent.event_date}
                onChange={(e) => setNewEvent({ ...newEvent, event_date: e.target.value })}
                className={inputClass}
              />
              <input
                required
                placeholder="Location"
                value={newEvent.location}
                onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                className={inputClass}
              />
            </div>
            <textarea
              required
              rows={2}
              placeholder="Summary"
              value={newEvent.summary}
              onChange={(e) => setNewEvent({ ...newEvent, summary: e.target.value })}
              className="w-full rounded-md border border-[#E5DFD3] px-3.5 py-2.5 text-base"
            />
            <button className="min-h-[48px] px-5 py-2.5 rounded-md bg-[#0A192F] text-white text-sm font-semibold">
              Publish Event
            </button>
          </form>

          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">
              Events ({events.length}) &amp; RSVPs ({rsvps.length})
            </h2>
            <div className="space-y-2.5 max-h-96 overflow-y-auto">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="p-4 rounded-md border border-[#E5DFD3] flex items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <div className="font-semibold text-[#0A192F]">{ev.title}</div>
                    <div className="text-xs text-[#525C68]">
                      {new Date(ev.event_date).toLocaleDateString()} •{' '}
                      {rsvps.filter((r) => r.event_id === ev.id).length} RSVPs
                    </div>
                  </div>
                  <button
                    onClick={async () => {
                      await deleteEvent(ev.id)
                      loadAll()
                    }}
                    className="min-h-[40px] px-3 py-1.5 rounded-md bg-red-50 text-red-700 text-xs font-semibold"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ANNOUNCEMENTS */}
      {tab === 'announcements' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              await upsertAnnouncement(newAnn)
              setNewAnn({
                title: '',
                category: 'General',
                content: '',
                is_pinned: false,
                is_published: true,
              })
              loadAll()
            }}
            className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-4"
          >
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">Post Announcement</h2>
            <input
              required
              placeholder="Notice Title"
              value={newAnn.title}
              onChange={(e) => setNewAnn({ ...newAnn, title: e.target.value })}
              className={inputClass}
            />
            <input
              placeholder="Category (e.g. Directory, Welfare)"
              value={newAnn.category}
              onChange={(e) => setNewAnn({ ...newAnn, category: e.target.value })}
              className={inputClass}
            />
            <textarea
              required
              rows={3}
              placeholder="Announcement content..."
              value={newAnn.content}
              onChange={(e) => setNewAnn({ ...newAnn, content: e.target.value })}
              className="w-full rounded-md border border-[#E5DFD3] px-3.5 py-2.5 text-base"
            />
            <label className="flex items-center gap-2.5 text-sm font-medium">
              <input
                type="checkbox"
                checked={newAnn.is_pinned}
                onChange={(e) => setNewAnn({ ...newAnn, is_pinned: e.target.checked })}
                className="w-4 h-4"
              />
              Pin to top
            </label>
            <button className="min-h-[48px] px-5 py-2.5 rounded-md bg-[#0A192F] text-white text-sm font-semibold">
              Publish Notice
            </button>
          </form>

          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">
              Published Notices ({announcements.length})
            </h2>
            {announcements.map((a) => (
              <div
                key={a.id}
                className="p-4 rounded-md border border-[#E5DFD3] flex items-center justify-between gap-3 text-sm"
              >
                <div>
                  <div className="font-semibold text-[#0A192F]">{a.title}</div>
                  <div className="text-xs text-[#525C68]">{a.category}</div>
                </div>
                <button
                  onClick={async () => {
                    await deleteAnnouncement(a.id)
                    loadAll()
                  }}
                  className="min-h-[40px] px-3 py-1.5 rounded-md bg-red-50 text-red-700 text-xs font-semibold"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ACHIEVEMENTS */}
      {tab === 'achievements' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              await upsertAchievement(newAch)
              setNewAch({
                title: '',
                alumni_name: '',
                batch_year: '',
                category: 'Leadership',
                summary: '',
                story: '',
                image_url: '',
                is_featured: true,
                is_published: true,
              })
              loadAll()
            }}
            className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-4"
          >
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">Add Success Story</h2>
            <input
              required
              placeholder="Headline"
              value={newAch.title}
              onChange={(e) => setNewAch({ ...newAch, title: e.target.value })}
              className={inputClass}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                placeholder="Alumnus Name"
                value={newAch.alumni_name}
                onChange={(e) => setNewAch({ ...newAch, alumni_name: e.target.value })}
                className={inputClass}
              />
              <input
                required
                placeholder="Batch Year"
                value={newAch.batch_year}
                onChange={(e) => setNewAch({ ...newAch, batch_year: e.target.value })}
                className={inputClass}
              />
            </div>
            <input
              placeholder="Image URL (Optional)"
              value={newAch.image_url}
              onChange={(e) => setNewAch({ ...newAch, image_url: e.target.value })}
              className={inputClass}
            />
            <input
              required
              placeholder="Short Summary"
              value={newAch.summary}
              onChange={(e) => setNewAch({ ...newAch, summary: e.target.value })}
              className={inputClass}
            />
            <textarea
              required
              rows={3}
              placeholder="Full Story"
              value={newAch.story}
              onChange={(e) => setNewAch({ ...newAch, story: e.target.value })}
              className="w-full rounded-md border border-[#E5DFD3] px-3.5 py-2.5 text-base"
            />
            <button className="min-h-[48px] px-5 py-2.5 rounded-md bg-[#0A192F] text-white text-sm font-semibold">
              Publish Story
            </button>
          </form>

          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">
              Achievements ({achievements.length})
            </h2>
            {achievements.map((a) => (
              <div
                key={a.id}
                className="p-4 rounded-md border border-[#E5DFD3] flex items-center justify-between gap-3 text-sm"
              >
                <div>
                  <div className="font-semibold text-[#0A192F]">{a.title}</div>
                  <div className="text-xs text-[#525C68]">
                    {a.alumni_name} (Batch {a.batch_year})
                  </div>
                </div>
                <button
                  onClick={async () => {
                    await deleteAchievement(a.id)
                    loadAll()
                  }}
                  className="min-h-[40px] px-3 py-1.5 rounded-md bg-red-50 text-red-700 text-xs font-semibold"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* GALLERY */}
      {tab === 'gallery' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              await upsertGalleryItem(newGal)
              setNewGal({
                title: '',
                album: 'Campus',
                caption: '',
                image_url: '',
                batch_year: '',
                is_published: true,
              })
              loadAll()
            }}
            className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-4"
          >
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">Add Gallery Photo</h2>
            <input
              required
              placeholder="Photo Title"
              value={newGal.title}
              onChange={(e) => setNewGal({ ...newGal, title: e.target.value })}
              className={inputClass}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                placeholder="Album (e.g. Campus, Reunions)"
                value={newGal.album}
                onChange={(e) => setNewGal({ ...newGal, album: e.target.value })}
                className={inputClass}
              />
              <input
                placeholder="Batch Year (optional)"
                value={newGal.batch_year}
                onChange={(e) => setNewGal({ ...newGal, batch_year: e.target.value })}
                className={inputClass}
              />
            </div>
            <input
              required
              placeholder="Image URL"
              value={newGal.image_url}
              onChange={(e) => setNewGal({ ...newGal, image_url: e.target.value })}
              className={inputClass}
            />
            <input
              placeholder="Caption"
              value={newGal.caption}
              onChange={(e) => setNewGal({ ...newGal, caption: e.target.value })}
              className={inputClass}
            />
            <button className="min-h-[48px] px-5 py-2.5 rounded-md bg-[#0A192F] text-white text-sm font-semibold">
              Add to Gallery
            </button>
          </form>

          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">
              Gallery Items ({gallery.length})
            </h2>
            {gallery.map((g) => (
              <div
                key={g.id}
                className="p-4 rounded-md border border-[#E5DFD3] flex items-center justify-between gap-3 text-sm"
              >
                <div>
                  <div className="font-semibold text-[#0A192F]">{g.title}</div>
                  <div className="text-xs text-[#525C68]">{g.album}</div>
                </div>
                <button
                  onClick={async () => {
                    await deleteGalleryItem(g.id)
                    loadAll()
                  }}
                  className="min-h-[40px] px-3 py-1.5 rounded-md bg-red-50 text-red-700 text-xs font-semibold"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REQUESTS */}
      {tab === 'requests' && (
        <div className="space-y-6">
          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">
              Give-Back &amp; Fee Support Inquiries ({giveBack.length})
            </h2>
            {giveBack.map((r) => (
              <div
                key={r.id}
                className="p-4 rounded-md border border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
              >
                <div>
                  <div className="font-semibold text-[#0A192F]">
                    {r.full_name} ({r.request_type}) • {r.email}
                  </div>
                  <div className="text-[#525C68] mt-0.5">{r.message}</div>
                </div>
                <select
                  value={r.status}
                  onChange={async (e) => {
                    await updateGiveBackStatus(r.id, e.target.value)
                    loadAll()
                  }}
                  className="min-h-[44px] rounded-md border border-[#E5DFD3] px-3 py-1.5 bg-white text-sm"
                >
                  <option value="new">New</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">
              Mentoring Requests ({mentoring.length})
            </h2>
            {mentoring.map((r) => (
              <div
                key={r.id}
                className="p-4 rounded-md border border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
              >
                <div>
                  <div className="font-semibold text-[#0A192F]">
                    {r.mentee_name} • {r.field} ({r.email})
                  </div>
                  <div className="text-[#525C68] mt-0.5">{r.message}</div>
                </div>
                <select
                  value={r.status}
                  onChange={async (e) => {
                    await updateMentoringStatus(r.id, e.target.value)
                    loadAll()
                  }}
                  className="min-h-[44px] rounded-md border border-[#E5DFD3] px-3 py-1.5 bg-white text-sm"
                >
                  <option value="new">New</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#0A192F]">
              Contact &amp; Directory Relay Messages ({contacts.length})
            </h2>
            {contacts.map((r) => (
              <div
                key={r.id}
                className="p-4 rounded-md border border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
              >
                <div>
                  <div className="font-semibold text-[#0A192F]">
                    {r.subject} — from {r.full_name} ({r.email})
                  </div>
                  <div className="text-[#525C68] mt-0.5">{r.message}</div>
                </div>
                <select
                  value={r.status}
                  onChange={async (e) => {
                    await updateContactStatus(r.id, e.target.value)
                    loadAll()
                  }}
                  className="min-h-[44px] rounded-md border border-[#E5DFD3] px-3 py-1.5 bg-white text-sm"
                >
                  <option value="new">New</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ROLES */}
      {tab === 'roles' && (
        <div className="bg-white rounded-md p-6 border border-[#E5DFD3] space-y-3 text-sm text-[#1E242B]">
          <h2 className="font-serif text-xl font-bold text-[#0A192F]">
            Role-Based Access Control (RBAC)
          </h2>
          <p className="text-[#525C68]">
            Admin roles are enforced both in the UI and in PostgreSQL Row-Level Security via{' '}
            <code>public.admin_roles</code>:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>
              <strong>super_admin:</strong> Full access to directory, approvals, Excel import/export,
              events, announcements, achievements, gallery, and assigning user roles.
            </li>
            <li>
              <strong>data_manager:</strong> Pending approvals, directory management, Excel
              import/export, and requests inbox.
            </li>
            <li>
              <strong>editor:</strong> Events, RSVPs, announcements, achievements, gallery, and
              requests inbox.
            </li>
          </ul>
        </div>
      )}

      {/* EDIT / ADD MODAL */}
      {editingAlum && (
        <div className="fixed inset-0 z-50 bg-[#06101E]/75 flex items-center justify-center p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              const { isNew, ...payload } = editingAlum
              if (isNew) {
                await createAlumniAdmin(payload)
              } else {
                await updateAlumni(editingAlum.id, payload)
              }
              setEditingAlum(null)
              loadAll()
            }}
            className="bg-white rounded-md max-w-lg w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto border border-[#E5DFD3]"
          >
            <h3 className="font-serif text-xl font-bold text-[#0A192F]">
              {editingAlum.isNew ? 'Add Alumnus' : 'Edit Alumnus'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="sm:col-span-2">
                <label className="font-semibold block mb-1">Full Name</label>
                <input
                  required
                  value={editingAlum.full_name}
                  onChange={(e) => setEditingAlum({ ...editingAlum, full_name: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Batch</label>
                <input
                  required
                  value={editingAlum.batch_year}
                  onChange={(e) => setEditingAlum({ ...editingAlum, batch_year: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Status</label>
                <select
                  value={editingAlum.status}
                  onChange={(e) => setEditingAlum({ ...editingAlum, status: e.target.value })}
                  className={inputClass}
                >
                  <option value="approved">approved</option>
                  <option value="pending">pending</option>
                  <option value="draft">draft</option>
                  <option value="hidden">hidden</option>
                  <option value="rejected">rejected</option>
                </select>
              </div>
              <div>
                <label className="font-semibold block mb-1">Profession</label>
                <input
                  value={editingAlum.profession}
                  onChange={(e) => setEditingAlum({ ...editingAlum, profession: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Organisation</label>
                <input
                  value={editingAlum.organisation || ''}
                  onChange={(e) =>
                    setEditingAlum({ ...editingAlum, organisation: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">City</label>
                <input
                  value={editingAlum.city || ''}
                  onChange={(e) => setEditingAlum({ ...editingAlum, city: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Country</label>
                <input
                  value={editingAlum.country || ''}
                  onChange={(e) => setEditingAlum({ ...editingAlum, country: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingAlum(null)}
                className="min-h-[48px] px-4 py-2 text-sm font-semibold text-[#525C68]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[48px] px-5 py-2 rounded-md bg-[#0A192F] text-white text-sm font-semibold"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
