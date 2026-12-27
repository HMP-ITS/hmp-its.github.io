/**
 * Google Apps Script — Backend Formulir Aspirasi HMP ITS
 *
 * CARA PENGGUNAAN:
 * 1. Buat Google Spreadsheet baru di Google Drive (mis. "Aspirasi HMP ITS 2026").
 * 2. Buka menu: Ekstensi (Extensions) -> Apps Script.
 * 3. Hapus seluruh kode bawaan, lalu salin dan tempel seluruh isi file ini.
 * 4. Simpan (Ctrl+S), lalu jalankan fungsi setupSheet() sekali (berikan izin akses).
 * 5. Klik tombol "Deploy" -> "New deployment":
 *    - Select type: Web app
 *    - Description: API Form Aspirasi HMP ITS
 *    - Execute as: Me (akun pengelola)
 *    - Who has access: Anyone
 * 6. Salin URL Web App yang dihasilkan (berakhiran /exec).
 * 7. Tempel URL tersebut ke file `.env` sebagai:
 *    VITE_ASPIRATION_SCRIPT_URL=https://script.google.com/macros/s/.../exec
 *    (atau langsung ke `aspirations.scriptUrl` di `src/data/organizationData.js`).
 * 8. Jalankan `build-hosting-its.bat` untuk membangun ulang folder `dist/`.
 */

const SHEET_NAME = 'Aspirasi';
const HEADERS = [
  'Timestamp (WIB)',
  'Nama Lengkap',
  'NRP',
  'Jenjang Studi',
  'Departemen / Program Studi',
  'Kategori',
  'Uraian Aspirasi',
  'Status Tindak Lanjut',
  'Catatan Pengurus'
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#13355B');
    headerRange.setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, HEADERS.length);
  }
  return sheet;
}

function setupSheet() {
  getOrCreateSheet_();
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      ok: true,
      service: 'HMP ITS Aspiration API',
      status: 'active'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const name = String(data.name || '').trim();
    const nrp = String(data.nrp || '').trim();
    const program = String(data.program || '').trim();
    const department = String(data.department || '').trim();
    const category = String(data.category || '').trim();
    const message = String(data.message || '').trim();

    if (!name || !message) {
      return ContentService
        .createTextOutput(JSON.stringify({
          ok: false,
          error: 'Nama lengkap dan uraian aspirasi wajib diisi.'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // Opsional: cegah formula injection di Google Sheets
    const safeCell = (val) => (/^[=+\-@\t\r]/.test(val) ? "'" + val : val);

    const timestamp = Utilities.formatDate(
      new Date(),
      'Asia/Jakarta',
      'yyyy-MM-dd HH:mm:ss'
    );

    const sheet = getOrCreateSheet_();
    sheet.appendRow([
      timestamp,
      safeCell(name),
      safeCell(nrp),
      safeCell(program),
      safeCell(department),
      safeCell(category),
      safeCell(message),
      'Baru',
      ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({
        ok: true,
        message: 'Aspirasi berhasil disimpan.'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        ok: false,
        error: err && err.message ? err.message : 'Terjadi kesalahan pada server.'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
