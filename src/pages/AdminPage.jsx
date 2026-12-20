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

  // Editing states
  const [editingAlum, setEditingAlum] = useState(null)
  const [importReport, setImportReport] = useState(null)
  const [importing, setImporting] = useState(false)

  // Quick add forms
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

  if (loading) {
    return <div className="py-20 text-center text-sm text-slate-500">Checking session...</div>
  }

  if (!user || !role) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm space-y-5">
          <div className="text-center">
            <div className="w-12 h-12 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-navy-900">Admin Portal</h1>
            <p className="text-xs text-slate-600 mt-1">
              Role-based access for Super Admins, Editors, and Data Managers.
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
              className="space-y-3.5"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              {authError && <p className="text-xs text-red-600">{authError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800"
              >
                Sign In with Supabase
              </button>
            </form>
          ) : (
            <div className="space-y-3">
              <div className="text-xs bg-gold-100 text-navy-900 p-3 rounded-lg border border-gold-400/50">
                <strong>Demo Mode Active:</strong> Supabase <code>.env</code> keys are not set yet.
                Choose a role below to preview the Admin Panel immediately.
              </div>
              <button
                type="button"
                onClick={() => signInDemo('super_admin')}
                className="w-full py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold"
              >
                Enter as Super Admin (Full Access)
              </button>
              <button
                type="button"
                onClick={() => signInDemo('data_manager')}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 text-sm font-semibold"
              >
                Enter as Data Manager (Directory &amp; Excel)
              </button>
              <button
                type="button"
                onClick={() => signInDemo('editor')}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 text-sm font-semibold"
              >
                Enter as Editor (Events, News, Gallery)
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  const pendingList = alumni.filter((a) => a.status === 'pending')
  const unverifiedCount = alumni.filter((a) => !a.is_verified || a.status === 'draft' || a.status === 'hidden').length
  const upcomingEventsCount = events.filter((e) => new Date(e.event_date) >= new Date()).length

  const NAV_ITEMS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'approvals', label: `Approvals (${pendingList.length})`, icon: UserCheck },
    { id: 'directory', label: 'Directory', icon: Users },
    { id: 'excel', label: 'Excel Import/Export', icon: FileSpreadsheet },
    { id: 'events', label: 'Events & RSVPs', icon: Calendar },
    { id: 'announcements', label: 'Announcements', icon: Bell },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'gallery', label: 'Gallery', icon: Images },
    { id: 'requests', label: 'Requests Inbox', icon: Inbox },
    { id: 'roles', label: 'RBAC Roles', icon: Shield },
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Admin Top Bar */}
      <div className="bg-navy-900 text-white rounded-2xl p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-gold-400 font-semibold">
            Role: {role.replace('_', ' ')} {!isSupabaseConfigured && '• Demo Mode'}
          </span>
          <h1 className="font-serif text-2xl font-bold">WCCT Alumni Admin Panel</h1>
        </div>
        <button
          onClick={signOut}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-navy-800 hover:bg-navy-700 text-xs font-semibold text-slate-200 self-start sm:self-auto"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                tab === item.id
                  ? 'bg-navy-900 text-gold-400 shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-navy-700'
              }`}
            >
              <Icon className="w-4 h-4" /> {item.label}
            </button>
          )
        })}
      </div>

      {/* OVERVIEW */}
      {tab === 'overview' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Pending Approvals', value: pendingList.length, tone: 'text-amber-600' },
            { label: 'Total Alumni Records', value: alumni.length, tone: 'text-navy-900' },
            { label: 'Hidden / Unverified', value: unverifiedCount, tone: 'text-slate-700' },
            { label: 'Upcoming Events', value: upcomingEventsCount, tone: 'text-emerald-700' },
          ].map((c) => (
            <div key={c.label} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
              <div className={`text-3xl font-bold ${c.tone}`}>{c.value}</div>
              <div className="text-xs font-medium text-slate-600 mt-1">{c.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* APPROVALS QUEUE */}
      {tab === 'approvals' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
          <h2 className="font-serif text-xl font-bold text-navy-900">
            Pending Registration Approvals ({pendingList.length})
          </h2>
          {pendingList.length === 0 ? (
            <p className="text-sm text-slate-500">All registrations have been reviewed.</p>
          ) : (
            <div className="space-y-3">
              {pendingList.map((a) => (
                <div
                  key={a.id}
                  className="p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-semibold text-navy-900">
                      {a.full_name}{' '}
                      <span className="text-xs font-medium text-gold-600">
                        • Batch {a.batch_year} ({a.class_section})
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      {a.profession} {a.organisation ? `@ ${a.organisation}` : ''} • {a.city},{' '}
                      {a.country}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Phone: {a.phone || '—'} | Email: {a.email || '—'}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={async () => {
                        await updateAlumni(a.id, { status: 'approved', is_verified: true })
                        loadAll()
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button
                      onClick={() => setEditingAlum(a)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={async () => {
                        await updateAlumni(a.id, { status: 'rejected' })
                        loadAll()
                      }}
                      className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" /> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* DIRECTORY MANAGER */}
      {tab === 'directory' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-navy-900">
              Directory Manager ({alumni.length})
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold"
            >
              <Plus className="w-4 h-4" /> Add Alumnus
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase">
                  <th className="py-2.5 pr-3">Name</th>
                  <th className="py-2.5 pr-3">Batch</th>
                  <th className="py-2.5 pr-3">Profession</th>
                  <th className="py-2.5 pr-3">Location</th>
                  <th className="py-2.5 pr-3">Status</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {alumni.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="py-2.5 pr-3 font-medium text-navy-900">{a.full_name}</td>
                    <td className="py-2.5 pr-3">{a.batch_year}</td>
                    <td className="py-2.5 pr-3">{a.profession}</td>
                    <td className="py-2.5 pr-3">
                      {[a.city, a.country].filter(Boolean).join(', ')}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          a.status === 'approved'
                            ? 'bg-emerald-50 text-emerald-700'
                            : a.status === 'pending'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right space-x-1.5 whitespace-nowrap">
                      <button
                        onClick={() => setEditingAlum(a)}
                        className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-navy-900"
                        title="Edit"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={async () => {
                          await updateAlumni(a.id, {
                            status: a.status === 'hidden' ? 'approved' : 'hidden',
                          })
                          loadAll()
                        }}
                        className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700"
                        title={a.status === 'hidden' ? 'Unhide' : 'Hide'}
                      >
                        {a.status === 'hidden' ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm(`Delete ${a.full_name}?`)) {
                            await deleteAlumni(a.id)
                            loadAll()
                          }
                        }}
                        className="p-1.5 rounded bg-red-50 hover:bg-red-100 text-red-700"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* EXCEL IMPORT / EXPORT */}
      {tab === 'excel' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
            <h2 className="font-serif text-xl font-bold text-navy-900">
              Bulk Import (.xlsx / .csv)
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Columns supported:{' '}
              <code>
                Name | Batch | Class | Roll No | Profession | Organisation | Designation | City |
                Country | Phone | Email | Photo filename | Public? | Mentor?
              </code>
              . Records import as <strong>draft</strong> (hidden) by default and check duplicates on{' '}
              <code>name + batch + phone</code>.
            </p>
            <div className="flex flex-wrap gap-3">
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold cursor-pointer">
                <Upload className="w-4 h-4" />
                {importing ? 'Importing...' : 'Upload .xlsx / .csv'}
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50"
              >
                <Download className="w-4 h-4" /> Download Template
              </button>
            </div>

            {importReport && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs space-y-1.5">
                <div className="font-semibold text-navy-900">Import Summary Report</div>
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

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
            <h2 className="font-serif text-xl font-bold text-navy-900">
              Export Directory (.xlsx)
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Download the complete alumni registry ({alumni.length} records) as an Excel
              spreadsheet for offline backups or batch coordinator review.
            </p>
            <button
              type="button"
              onClick={() => exportAlumniToExcel(alumni)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-semibold"
            >
              <Download className="w-4 h-4" /> Export All to .xlsx
            </button>
          </div>
        </div>
      )}

      {/* EVENTS & RSVPS */}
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
            className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3"
          >
            <h2 className="font-serif text-lg font-bold text-navy-900">Add Event</h2>
            <input
              required
              placeholder="Event Title"
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                type="datetime-local"
                value={newEvent.event_date}
                onChange={(e) => setNewEvent({ ...newEvent, event_date: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Location"
                value={newEvent.location}
                onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <textarea
              required
              rows={2}
              placeholder="Summary"
              value={newEvent.summary}
              onChange={(e) => setNewEvent({ ...newEvent, summary: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold">
              Publish Event
            </button>
          </form>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <h2 className="font-serif text-lg font-bold text-navy-900">
              Events ({events.length}) &amp; RSVPs ({rsvps.length})
            </h2>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-semibold text-navy-900">{ev.title}</div>
                    <div className="text-slate-500">
                      {new Date(ev.event_date).toLocaleDateString()} •{' '}
                      {rsvps.filter((r) => r.event_id === ev.id).length} RSVPs
                    </div>
                  </div>
                  <button
                    onClick={async () => {
                      await deleteEvent(ev.id)
                      loadAll()
                    }}
                    className="p-1.5 rounded bg-red-50 text-red-700"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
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
            className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3"
          >
            <h2 className="font-serif text-lg font-bold text-navy-900">Post Announcement</h2>
            <input
              required
              placeholder="Notice Title"
              value={newAnn.title}
              onChange={(e) => setNewAnn({ ...newAnn, title: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              placeholder="Category (e.g. Directory, Welfare)"
              value={newAnn.category}
              onChange={(e) => setNewAnn({ ...newAnn, category: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={3}
              placeholder="Announcement content..."
              value={newAnn.content}
              onChange={(e) => setNewAnn({ ...newAnn, content: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <label className="flex items-center gap-2 text-xs font-medium">
              <input
                type="checkbox"
                checked={newAnn.is_pinned}
                onChange={(e) => setNewAnn({ ...newAnn, is_pinned: e.target.checked })}
              />
              Pin to top
            </label>
            <button className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold">
              Publish Notice
            </button>
          </form>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-2.5">
            <h2 className="font-serif text-lg font-bold text-navy-900">
              Published Notices ({announcements.length})
            </h2>
            {announcements.map((a) => (
              <div
                key={a.id}
                className="p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs"
              >
                <div>
                  <div className="font-semibold text-navy-900">{a.title}</div>
                  <div className="text-slate-500">{a.category}</div>
                </div>
                <button
                  onClick={async () => {
                    await deleteAnnouncement(a.id)
                    loadAll()
                  }}
                  className="p-1.5 rounded bg-red-50 text-red-700"
                >
                  <Trash2 className="w-3.5 h-3.5" />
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
            className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3"
          >
            <h2 className="font-serif text-lg font-bold text-navy-900">Add Success Story</h2>
            <input
              required
              placeholder="Headline"
              value={newAch.title}
              onChange={(e) => setNewAch({ ...newAch, title: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Alumnus Name"
                value={newAch.alumni_name}
                onChange={(e) => setNewAch({ ...newAch, alumni_name: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Batch Year"
                value={newAch.batch_year}
                onChange={(e) => setNewAch({ ...newAch, batch_year: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <input
              placeholder="Image URL (Optional)"
              value={newAch.image_url}
              onChange={(e) => setNewAch({ ...newAch, image_url: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Short Summary"
              value={newAch.summary}
              onChange={(e) => setNewAch({ ...newAch, summary: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={3}
              placeholder="Full Story"
              value={newAch.story}
              onChange={(e) => setNewAch({ ...newAch, story: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold">
              Publish Story
            </button>
          </form>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-2.5">
            <h2 className="font-serif text-lg font-bold text-navy-900">
              Achievements ({achievements.length})
            </h2>
            {achievements.map((a) => (
              <div
                key={a.id}
                className="p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs"
              >
                <div>
                  <div className="font-semibold text-navy-900">{a.title}</div>
                  <div className="text-slate-500">
                    {a.alumni_name} (Batch {a.batch_year})
                  </div>
                </div>
                <button
                  onClick={async () => {
                    await deleteAchievement(a.id)
                    loadAll()
                  }}
                  className="p-1.5 rounded bg-red-50 text-red-700"
                >
                  <Trash2 className="w-3.5 h-3.5" />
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
            className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3"
          >
            <h2 className="font-serif text-lg font-bold text-navy-900">Add Gallery Photo</h2>
            <input
              required
              placeholder="Photo Title"
              value={newGal.title}
              onChange={(e) => setNewGal({ ...newGal, title: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Album (e.g. Campus, Reunions)"
                value={newGal.album}
                onChange={(e) => setNewGal({ ...newGal, album: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                placeholder="Batch Year (optional)"
                value={newGal.batch_year}
                onChange={(e) => setNewGal({ ...newGal, batch_year: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <input
              required
              placeholder="Image URL"
              value={newGal.image_url}
              onChange={(e) => setNewGal({ ...newGal, image_url: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              placeholder="Caption"
              value={newGal.caption}
              onChange={(e) => setNewGal({ ...newGal, caption: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold">
              Add to Gallery
            </button>
          </form>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-2.5">
            <h2 className="font-serif text-lg font-bold text-navy-900">
              Gallery Items ({gallery.length})
            </h2>
            {gallery.map((g) => (
              <div
                key={g.id}
                className="p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs"
              >
                <div>
                  <div className="font-semibold text-navy-900">{g.title}</div>
                  <div className="text-slate-500">{g.album}</div>
                </div>
                <button
                  onClick={async () => {
                    await deleteGalleryItem(g.id)
                    loadAll()
                  }}
                  className="p-1.5 rounded bg-red-50 text-red-700"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REQUESTS INBOX */}
      {tab === 'requests' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <h2 className="font-serif text-lg font-bold text-navy-900">
              Give-Back &amp; Fee Support Inquiries ({giveBack.length})
            </h2>
            {giveBack.map((r) => (
              <div
                key={r.id}
                className="p-3.5 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-semibold text-navy-900">
                    {r.full_name} ({r.request_type}) • {r.email}
                  </div>
                  <div className="text-slate-600 mt-0.5">{r.message}</div>
                </div>
                <select
                  value={r.status}
                  onChange={async (e) => {
                    await updateGiveBackStatus(r.id, e.target.value)
                    loadAll()
                  }}
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white"
                >
                  <option value="new">new</option>
                  <option value="in_progress">in_progress</option>
                  <option value="resolved">resolved</option>
                </select>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <h2 className="font-serif text-lg font-bold text-navy-900">
              Mentoring Requests ({mentoring.length})
            </h2>
            {mentoring.map((r) => (
              <div
                key={r.id}
                className="p-3.5 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-semibold text-navy-900">
                    {r.mentee_name} • {r.field} ({r.email})
                  </div>
                  <div className="text-slate-600 mt-0.5">{r.message}</div>
                </div>
                <select
                  value={r.status}
                  onChange={async (e) => {
                    await updateMentoringStatus(r.id, e.target.value)
                    loadAll()
                  }}
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white"
                >
                  <option value="new">new</option>
                  <option value="in_progress">in_progress</option>
                  <option value="resolved">resolved</option>
                </select>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <h2 className="font-serif text-lg font-bold text-navy-900">
              Contact &amp; Directory Relay Messages ({contacts.length})
            </h2>
            {contacts.map((r) => (
              <div
                key={r.id}
                className="p-3.5 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-semibold text-navy-900">
                    {r.subject} — from {r.full_name} ({r.email})
                  </div>
                  <div className="text-slate-600 mt-0.5">{r.message}</div>
                </div>
                <select
                  value={r.status}
                  onChange={async (e) => {
                    await updateContactStatus(r.id, e.target.value)
                    loadAll()
                  }}
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white"
                >
                  <option value="new">new</option>
                  <option value="in_progress">in_progress</option>
                  <option value="resolved">resolved</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RBAC ROLES INFO */}
      {tab === 'roles' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3 text-sm text-slate-700">
          <h2 className="font-serif text-xl font-bold text-navy-900">
            Role-Based Access Control (RBAC)
          </h2>
          <p className="text-xs text-slate-600">
            Admin roles are enforced both in the UI and in PostgreSQL Row-Level Security via{' '}
            <code>public.admin_roles</code>:
          </p>
          <ul className="list-disc list-inside text-xs space-y-1.5">
            <li>
              <strong>super_admin:</strong> Full access to directory, approvals, Excel import/export,
              events, announcements, achievements, gallery, and assigning user roles.
            </li>
            <li>
              <strong>data_manager:</strong> Approvals queue, directory management, Excel
              import/export, and requests inbox.
            </li>
            <li>
              <strong>editor:</strong> Events, RSVPs, announcements, achievements, gallery, and
              requests inbox.
            </li>
          </ul>
        </div>
      )}

      {/* EDIT / ADD ALUMNUS MODAL */}
      {editingAlum && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 flex items-center justify-center p-4">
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
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-3 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <h3 className="font-serif text-lg font-bold text-navy-900">
              {editingAlum.isNew ? 'Add Alumnus' : 'Edit Alumnus'}
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="col-span-2">
                <label className="font-semibold block mb-1">Full Name</label>
                <input
                  required
                  value={editingAlum.full_name}
                  onChange={(e) => setEditingAlum({ ...editingAlum, full_name: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Batch</label>
                <input
                  required
                  value={editingAlum.batch_year}
                  onChange={(e) => setEditingAlum({ ...editingAlum, batch_year: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Status</label>
                <select
                  value={editingAlum.status}
                  onChange={(e) => setEditingAlum({ ...editingAlum, status: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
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
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Organisation</label>
                <input
                  value={editingAlum.organisation || ''}
                  onChange={(e) =>
                    setEditingAlum({ ...editingAlum, organisation: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">City</label>
                <input
                  value={editingAlum.city || ''}
                  onChange={(e) => setEditingAlum({ ...editingAlum, city: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Country</label>
                <input
                  value={editingAlum.country || ''}
                  onChange={(e) => setEditingAlum({ ...editingAlum, country: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingAlum(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold"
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
