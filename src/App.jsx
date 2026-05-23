import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Printer,
  FileSpreadsheet,
  CheckCircle,
  Award,
  User,
  BookOpen,
} from 'lucide-react';

// --- MOCK DATA BERDASARKAN SCREENSHOT ---
const MOCK_DATA = [
  {
    no: 114,
    nama: 'ALISYA NINDYA PUTRI',
    nipd: '24004',
    nisn: '123',
    rombel: 'VIII-1',
    wudhu_skor: '27',
    wudhu_nilai: '96.43',
    sholat_skor: '28',
    sholat_nilai: '100.00',
  },
  {
    no: 139,
    nama: 'ANDI ALISHA HASYA PUTRI',
    nipd: '24005',
    nisn: '123',
    rombel: 'VIII-1',
    wudhu_skor: '19',
    wudhu_nilai: '67.86',
    sholat_skor: '27',
    sholat_nilai: '96.43',
  },
  {
    no: 166,
    nama: 'ANDI QANITAH AUFA YUMNI',
    nipd: '24006',
    nisn: '123',
    rombel: 'VIII-1',
    wudhu_skor: '28',
    wudhu_nilai: '100.00',
    sholat_skor: '28',
    sholat_nilai: '100.00',
  },
  {
    no: 205,
    nama: 'AQIFA HUMAIRA',
    nipd: '24007',
    nisn: '123',
    rombel: 'VIII-1',
    wudhu_skor: '25',
    wudhu_nilai: '89.29',
    sholat_skor: '28',
    sholat_nilai: '100.00',
  },
  {
    no: 212,
    nama: 'ARA NAURA FIRDAUS',
    nipd: '24008',
    nisn: '123',
    rombel: 'VIII-1',
    wudhu_skor: '20',
    wudhu_nilai: '71.43',
    sholat_skor: '27',
    sholat_nilai: '96.43',
  },
  {
    no: 358,
    nama: 'FAKHIRAH ULYAZAHRAH ANHAR',
    nipd: '24012',
    nisn: '123',
    rombel: 'VIII-1',
    wudhu_skor: '24',
    wudhu_nilai: '85.71',
    sholat_skor: '28',
    sholat_nilai: '100.00',
  },
  {
    no: 385,
    nama: 'FILZA TRIANINDYAH PUTRI RAFIUDDIN',
    nipd: '24013',
    nisn: '123',
    rombel: 'VIII-1',
    wudhu_skor: '26',
    wudhu_nilai: '92.86',
    sholat_skor: '28',
    sholat_nilai: '100.00',
  },
];

export default function App() {
  const [students, setStudents] = useState(MOCK_DATA);
  const [selectedStudent, setSelectedStudent] = useState(MOCK_DATA[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // --- 1. MASUKKAN LINK CSV PUBLIK GOOGLE SHEET ANDA DI SINI ---
  // Ganti string kosong di bawah dengan link Publish to Web (format CSV) dari Google Sheet Anda
  const GOOGLE_SHEET_CSV_URL =
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vSMl3ax4hIC_uQwTawnVSWnmPOq3jCM9OVIddL3wECyo3W3X531JgqLXIi-a2W_vYatW_8zOnpcxTmh/pub?gid=0&single=true&output=csv';

  // --- 2. SCRIPT INTEGRASI OTOMATIS ---
  // Akan dijalankan otomatis saat website pertama kali dibuka
  useEffect(() => {
    if (GOOGLE_SHEET_CSV_URL) {
      fetchGoogleSheetData();
    }
  }, []);

  // Filter students based on search
  const filteredStudents = students.filter(
    (student) =>
      student.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.nisn.includes(searchTerm)
  );

  const handlePrint = () => {
    window.print();
  };

  // Fungsi untuk memparsing CSV dari Google Sheets URL secara otomatis
  const fetchGoogleSheetData = async () => {
    setIsLoading(true);
    try {
      // Mengambil data dari link CSV yang dipublish
      const response = await fetch(GOOGLE_SHEET_CSV_URL);
      const csvText = await response.text();

      // Simple CSV parser
      const rows = csvText.split('\n').map((row) => row.split(','));

      const parsedData = rows
        .slice(1)
        .map((row) => {
          // Pemetaan disesuaikan dengan Google Sheet (kolom B = index 1, dst)
          return {
            nama: row[1] || '',
            nipd: row[2] || '',
            nisn: row[4] || '',
            rombel: row[9] || '',
            wudhu_nilai: row[25] || '0', // Estimasi Kolom Z (Skor Total Wudhu)
            sholat_nilai: row[38] || '0', // Estimasi Kolom AM (Skor Total Sholat)
          };
        })
        .filter((item) => item.nama !== ''); // Hapus baris kosong

      if (parsedData.length > 0) {
        setStudents(parsedData);
        setSelectedStudent(parsedData[0]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      alert(
        'Gagal mengambil data dari Google Sheet otomatis. Memuat data simulasi.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const getPredikat = (nilai) => {
    const n = parseFloat(nilai);
    if (n >= 90) return 'Sangat Baik (A)';
    if (n >= 80) return 'Baik (B)';
    if (n >= 70) return 'Cukup (C)';
    return 'Kurang (D)';
  };

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans">
      {/* CSS KHUSUS UNTUK PRINTING */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            background-color: white !important;
          }
          .no-print {
            display: none !important;
          }
          .print-area {
            display: block !important;
            width: 210mm;
            height: 297mm;
            margin: 0 auto;
            position: absolute;
            top: 0;
            left: 0;
            box-shadow: none !important;
          }
        }
      `,
        }}
      />

      {/* --- SIDEBAR KIRI (LIST DATA) - DIHIDDEN SAAT PRINT --- */}
      <div className="w-1/3 bg-white border-r shadow-xl flex flex-col no-print z-10 relative">
        <div className="p-6 bg-emerald-700 text-white shadow-md">
          <div className="flex items-center space-x-3 mb-2">
            <Award className="w-8 h-8 text-yellow-300" />
            <h1 className="text-2xl font-bold">Sistem Sertifikat</h1>
          </div>
          <p className="text-emerald-100 text-sm">
            Praktek Ibadah (Wudhu & Sholat)
          </p>
        </div>

        {/* Loading Indicator */}
        {isLoading && (
          <div className="p-2 bg-yellow-100 text-yellow-800 text-xs text-center font-bold animate-pulse border-b border-yellow-200">
            Sedang mensinkronisasi data dari Google Sheet...
          </div>
        )}

        {/* Pencarian */}
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari Nama atau NISN..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Daftar Siswa */}
        <div className="flex-1 overflow-y-auto">
          {filteredStudents.map((student, index) => (
            <div
              key={index}
              onClick={() => setSelectedStudent(student)}
              className={`p-4 border-b cursor-pointer transition flex items-center space-x-4
                ${
                  selectedStudent.nama === student.nama
                    ? 'bg-emerald-100 border-l-4 border-emerald-600'
                    : 'hover:bg-gray-50'
                }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white
                ${
                  selectedStudent.nama === student.nama
                    ? 'bg-emerald-600'
                    : 'bg-gray-400'
                }`}
              >
                {student.nama.charAt(0)}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 text-sm">
                  {student.nama}
                </h3>
                <p className="text-xs text-gray-500">
                  NISN: {student.nisn} | Kelas: {student.rombel}
                </p>
              </div>
              <CheckCircle
                className={`w-5 h-5 ${
                  parseFloat(student.sholat_nilai) >= 80
                    ? 'text-green-500'
                    : 'text-gray-300'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* --- KANAN (PREVIEW SERTIFIKAT) --- */}
      <div className="w-2/3 bg-gray-200 p-8 flex flex-col items-center justify-start overflow-y-auto relative">
        {/* Kontrol Atas (Tidak Dicetak) */}
        <div className="no-print w-full max-w-4xl flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Preview Sertifikat
            </h2>
            <p className="text-sm text-gray-500">
              Pastikan layout sesuai sebelum mencetak.
            </p>
          </div>
          <button
            onClick={handlePrint}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold shadow-lg transition transform hover:scale-105"
          >
            <Printer className="w-5 h-5 mr-2" />
            Cetak Sertifikat (Ctrl+P)
          </button>
        </div>

        {/* ========================================================= */}
        {/* HALAMAN SERTIFIKAT (A4 PORTRAIT) */}
        {/* ========================================================= */}
        <div
          className="print-area bg-white shadow-2xl relative flex flex-col"
          style={{
            width: '210mm',
            height: '297mm',
            padding: '15mm',
            boxSizing: 'border-box',
          }}
        >
          {/* Ornamen Border Sertifikat */}
          <div className="absolute inset-0 m-4 border-[10px] border-double border-emerald-800 pointer-events-none opacity-90 rounded-xl"></div>
          <div className="absolute inset-0 m-6 border border-emerald-600 pointer-events-none opacity-50 rounded-lg"></div>

          {/* Header Sertifikat */}
          <div className="text-center mt-12 mb-8 relative z-10">
            <div className="mx-auto w-24 h-24 mb-4 bg-emerald-100 border-2 border-emerald-600 rounded-full flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-emerald-700" />
            </div>
            <h1 className="text-3xl font-extrabold text-emerald-900 tracking-widest uppercase font-serif">
              Sertifikat Kelulusan
            </h1>
            <h2 className="text-xl font-bold text-gray-700 mt-2 uppercase">
              Ujian Praktek Ibadah
            </h2>
            <div className="w-48 h-1 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
            <p className="mt-3 text-sm text-gray-500 font-medium">
              Nomor: 421/PI-CERT/V/2026
            </p>
          </div>

          {/* Isi Sertifikat */}
          <div className="flex-1 flex flex-col text-center px-16 relative z-10 mt-4">
            <p className="text-lg text-gray-700 mb-6 font-serif">
              Diberikan sebagai bentuk penghargaan dan pengakuan kepada:
            </p>

            {/* Nama Siswa */}
            <div className="bg-emerald-50 py-4 px-8 rounded-xl border border-emerald-100 shadow-sm inline-block mx-auto min-w-[80%]">
              <h2 className="text-4xl font-bold text-gray-900 mb-2 uppercase font-serif tracking-wide">
                {selectedStudent.nama}
              </h2>
              <div className="flex justify-center space-x-6 text-gray-700 font-medium">
                <span className="flex items-center">
                  <User className="w-4 h-4 mr-1" /> NISN: {selectedStudent.nisn}
                </span>
                <span>•</span>
                <span>NIPD: {selectedStudent.nipd}</span>
                <span>•</span>
                <span>Kelas: {selectedStudent.rombel}</span>
              </div>
            </div>

            <p className="text-lg text-gray-700 mt-10 mb-8 font-serif leading-relaxed">
              Telah mengikuti dan menyelesaikan Evaluasi Praktek Ibadah (Wudhu
              dan Sholat) dengan hasil pencapaian yang tertulis di bawah ini.
            </p>

            {/* Tabel Nilai */}
            <div className="w-full mx-auto bg-white rounded-lg overflow-hidden border border-gray-300 shadow-sm mt-4">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-emerald-800 text-white text-center">
                    <th className="py-3 px-4 font-bold border-b border-emerald-900">
                      Materi Evaluasi
                    </th>
                    <th className="py-3 px-4 font-bold border-b border-emerald-900 border-l">
                      Nilai Akhir
                    </th>
                    <th className="py-3 px-4 font-bold border-b border-emerald-900 border-l">
                      Predikat
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-800 text-lg">
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium flex items-center">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
                      Praktek Wudhu
                    </td>
                    <td className="py-4 px-6 text-center font-bold border-l border-gray-200">
                      {selectedStudent.wudhu_nilai}
                    </td>
                    <td className="py-4 px-6 text-center font-semibold text-emerald-700 border-l border-gray-200">
                      {getPredikat(selectedStudent.wudhu_nilai)}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50 bg-emerald-50/30">
                    <td className="py-4 px-6 font-medium flex items-center">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
                      Praktek Sholat
                    </td>
                    <td className="py-4 px-6 text-center font-bold border-l border-gray-200">
                      {selectedStudent.sholat_nilai}
                    </td>
                    <td className="py-4 px-6 text-center font-semibold text-emerald-700 border-l border-gray-200">
                      {getPredikat(selectedStudent.sholat_nilai)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Kesimpulan */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 italic">
                "Semoga ilmu yang didapatkan berkah dan diamalkan dalam
                kehidupan sehari-hari."
              </p>
            </div>
          </div>

          {/* Footer & Tanda Tangan */}
          <div className="mt-auto pt-8 flex justify-between px-16 relative z-10 mb-12">
            <div className="text-center">
              <p className="text-gray-700 mb-16 font-medium">Guru Penguji,</p>
              <div className="w-40 border-b border-gray-800 mx-auto"></div>
              <p className="mt-2 font-bold text-gray-800">Ust. Ahmad S.Pd.I</p>
              <p className="text-sm text-gray-500">
                NIP. 19800101 200501 1 001
              </p>
            </div>

            <div className="text-center">
              <p className="text-gray-700 mb-2 font-medium">
                Makassar, 24 Mei 2026
              </p>
              <p className="text-gray-700 mb-14 font-medium">Kepala Sekolah,</p>
              <div className="w-40 border-b border-gray-800 mx-auto"></div>
              <p className="mt-2 font-bold text-gray-800">
                Dr. H. Ibrahim, M.Pd
              </p>
              <p className="text-sm text-gray-500">
                NIP. 19750505 200003 1 002
              </p>
            </div>
          </div>

          {/* Pita Dekorasi Bawah */}
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-emerald-800 rounded-b-xl opacity-90"></div>
        </div>
      </div>
    </div>
  );
}
