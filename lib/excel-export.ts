import * as XLSX from 'xlsx'

export interface WaitlistRecord {
  id?: string
  firstName: string
  lastName: string
  email: string
  company: string
  position: string
  phone: string
  interests: string
  experience: string
  signupDate: string
}

export const exportToExcel = (data: WaitlistRecord[], filename = 'shipbroker-waitlist.xlsx') => {
  if (!data || data.length === 0) {
    alert('No data to export')
    return
  }

  // Format data for Excel
  const exportData = data.map((record, index) => ({
    '#': index + 1,
    'First Name': record.firstName,
    'Last Name': record.lastName,
    'Email': record.email,
    'Company': record.company,
    'Position': record.position,
    'Phone': record.phone,
    'Interests': record.interests,
    'Experience': record.experience,
    'Signup Date': record.signupDate,
  }))

  // Create workbook and worksheet
  const ws = XLSX.utils.json_to_sheet(exportData)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Waitlist')

  // Style the header row
  const range = XLSX.utils.decode_range(ws['!ref'] || 'A1')
  for (let C = range.s.c; C <= range.e.c; ++C) {
    const address = XLSX.utils.encode_cell({ r: 0, c: C })
    if (!ws[address]) continue
    ws[address].s = {
      font: { bold: true, color: { rgb: 'FFFFFF' } },
      fill: { fgColor: { rgb: '8B5CF6' } },
      alignment: { horizontal: 'center', vertical: 'center' },
    }
  }

  // Set column widths
  const columnWidths = [4, 12, 12, 25, 15, 15, 15, 30, 12, 18]
  ws['!cols'] = columnWidths.map(width => ({ wch: width }))

  // Add borders and formatting to all cells
  for (let R = range.s.r + 1; R <= range.e.r; ++R) {
    for (let C = range.s.c; C <= range.e.c; ++C) {
      const address = XLSX.utils.encode_cell({ r: R, c: C })
      if (!ws[address]) continue
      ws[address].s = {
        border: {
          top: { style: 'thin', color: { rgb: 'E0E7FF' } },
          bottom: { style: 'thin', color: { rgb: 'E0E7FF' } },
          left: { style: 'thin', color: { rgb: 'E0E7FF' } },
          right: { style: 'thin', color: { rgb: 'E0E7FF' } },
        },
        alignment: { horizontal: 'left', vertical: 'center', wrapText: true },
      }
    }
  }

  // Save the file
  XLSX.writeFile(wb, filename, { compression: true })
}

export const generateMockData = (): WaitlistRecord[] => {
  return [
    {
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@example.com',
      company: 'Global Maritime Solutions',
      position: 'Chief Broker',
      phone: '+1-555-0123',
      interests: 'Tanker Trading, Fleet Management',
      experience: '10+',
      signupDate: new Date().toISOString().split('T')[0],
    },
    {
      firstName: 'Maria',
      lastName: 'Garcia',
      email: 'maria.garcia@example.com',
      company: 'Atlantic Shipping Ltd',
      position: 'Senior Broker',
      phone: '+34-555-0456',
      interests: 'Container Trading, Logistics',
      experience: '5-10',
      signupDate: new Date().toISOString().split('T')[0],
    },
  ]
}
