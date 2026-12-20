import * as XLSX from 'xlsx'

export const EXCEL_COLUMNS = [
  'Name',
  'Batch',
  'Class',
  'Roll No',
  'Profession',
  'Organisation',
  'Designation',
  'City',
  'Country',
  'Phone',
  'Email',
  'Photo filename',
  'Public?',
  'Mentor?',
]

export function parseSpreadsheetFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result)
        const workbook = XLSX.read(data, { type: 'array' })
        const firstSheet = workbook.SheetNames[0]
        const rows = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheet], { defval: '' })
        resolve(rows)
      } catch (err) {
        reject(err)
      }
    }
    reader.onerror = reject
    reader.readAsArrayBuffer(file)
  })
}

export function exportAlumniToExcel(alumniList, filename = 'wcct_alumni_directory.xlsx') {
  const rows = alumniList.map((a) => ({
    Name: a.full_name,
    Batch: a.batch_year,
    Class: a.class_section || '',
    'Roll No': a.roll_no || '',
    Profession: a.profession || '',
    Organisation: a.organisation || '',
    Designation: a.designation || '',
    City: a.city || '',
    Country: a.country || '',
    Phone: a.phone || '',
    Email: a.email || '',
    'Photo filename': a.photo_url || '',
    'Public?': a.consent_show_profile ? 'Yes' : 'No',
    'Mentor?': a.willing_to_mentor ? 'Yes' : 'No',
    Status: a.status,
  }))
  const ws = XLSX.utils.json_to_sheet(rows)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Alumni Directory')
  XLSX.writeFile(wb, filename)
}

export function downloadImportTemplate() {
  const sample = [
    {
      Name: 'Engr. Tariq Aziz',
      Batch: '2014',
      Class: 'Jinnah Wing - A',
      'Roll No': '3104',
      Profession: 'Engineering',
      Organisation: 'FWO',
      Designation: 'Project Engineer',
      City: 'Rawalpindi',
      Country: 'Pakistan',
      Phone: '+92 300 5553104',
      Email: 'tariq.aziz@example.com',
      'Photo filename': '',
      'Public?': 'Yes',
      'Mentor?': 'Yes',
    },
  ]
  const ws = XLSX.utils.json_to_sheet(sample, { header: EXCEL_COLUMNS })
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Template')
  XLSX.writeFile(wb, 'wcct_alumni_import_template.xlsx')
}
