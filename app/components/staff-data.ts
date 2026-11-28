export type ReportStatus =
  | "Diterima"
  | "Dalam Peninjauan"
  | "Selesai Ditindaklanjuti";

export type StaffTab =
  | "ringkasan"
  | "laporan"
  | "hotline"
  | "mendesak"
  | "arsip"
  | "penugasan"
  | "catatan"
  | "bukti"
  | "analitik"
  | "publikasi"
  | "kategori"
  | "lokasi"
  | "pelapor"
  | "tim"
  | "log"
  | "pengaturan"
  | "akun";

export interface StaffReport {
  id: string;
  pelapor: string;
  peran: string;
  nomorInduk: string;
  unitPelapor: string;
  kontakPelapor: string;
  kategori: string;
  urgensi: "Rendah" | "Sedang" | "Tinggi";
  lokasi: string;
  judul: string;
  tanggal: string;
  status: ReportStatus;
  petugas: string;
  buktiVerified: boolean;
  catatan: string;
}

export const INITIAL_REPORTS: StaffReport[] = [
  {
    id: "WB-2026-01",
    pelapor: "Budi Santoso",
    peran: "Siswa",
    nomorInduk: "202410085",
    unitPelapor: "XII RPL 1",
    kontakPelapor: "budi.24@smktelkom-jkt.sch.id",
    kategori: "Kerusakan Fasilitas Sekolah",
    urgensi: "Tinggi",
    lokasi: "Lab Jaringan 2",
    judul: "Kerusakan Perangkat di Lab Jaringan",
    tanggal: "18 Nov 2026",
    status: "Selesai Ditindaklanjuti",
    petugas: "Tim Sarpras",
    buktiVerified: true,
    catatan: "Switch dan kabel power sudah diganti oleh teknisi lab.",
  },
  {
    id: "WB-2026-02",
    pelapor: "Siti Rahma",
    peran: "Guru",
    nomorInduk: "1989041201",
    unitPelapor: "Guru Bimbingan Konseling",
    kontakPelapor: "siti.rahma@smktelkom-jkt.sch.id",
    kategori: "Perundungan / Bullying",
    urgensi: "Tinggi",
    lokasi: "Area Kantin",
    judul: "Dugaan Perundungan di Area Kantin",
    tanggal: "24 Nov 2026",
    status: "Dalam Peninjauan",
    petugas: "Tim BK",
    buktiVerified: true,
    catatan: "Sedang dilakukan pemanggilan saksi dan klarifikasi.",
  },
  {
    id: "WB-2026-03",
    pelapor: "Andi Pratama",
    peran: "Staf / Karyawan",
    nomorInduk: "202107004",
    unitPelapor: "Keamanan & Sarpras",
    kontakPelapor: "andi.pratama@smktelkom-jkt.sch.id",
    kategori: "Keamanan & Ketertiban Lingkungan",
    urgensi: "Sedang",
    lokasi: "Gerbang Belakang",
    judul: "Lampu Penerangan Gerbang Belakang Mati",
    tanggal: "26 Nov 2026",
    status: "Diterima",
    petugas: "Belum Ditugaskan",
    buktiVerified: false,
    catatan: "Menunggu pengecekan kelistrikan oleh petugas keamanan.",
  },
];

export const INITIAL_CATEGORIES = [
  "Perundungan / Bullying",
  "Pelanggaran Tata Tertib",
  "Kerusakan Fasilitas Sekolah",
  "Pungutan Liar / Keuangan",
  "Keamanan & Ketertiban Lingkungan",
];

export const INITIAL_LOCATIONS = [
  "Lab Jaringan 1 & 2",
  "Ruang Kelas Gedung A",
  "Area Kantin",
  "Gerbang Utama & Belakang",
  "Perpustakaan",
];

export const INITIAL_STAFF_TEAM = [
  {
    nama: "Drs. Hendra Wijaya",
    nip: "1978051401",
    unit: "Manajemen Sekolah",
    telepon: "0812-3456-7801",
    peran: "Koordinator Pengawas",
    email: "hendra@smktelkom-jkt.sch.id",
    status: "Aktif",
  },
  {
    nama: "Rina Kusuma, S.Pd.",
    nip: "1986092203",
    unit: "Bimbingan Konseling",
    telepon: "0812-3456-7802",
    peran: "Tim Bimbingan Konseling",
    email: "rina.bk@smktelkom-jkt.sch.id",
    status: "Aktif",
  },
  {
    nama: "Fajar Nugroho, S.T.",
    nip: "1991031107",
    unit: "Sarpras & IT",
    telepon: "0812-3456-7803",
    peran: "Tim Sarpras & IT",
    email: "fajar.it@smktelkom-jkt.sch.id",
    status: "Aktif",
  },
];

export interface HotlineCall {
  id: string;
  ekstensi: string;
  lokasi: string;
  koordinat: string;
  waktu: string;
  status: "Berdering" | "Terjawab" | "Selesai";
}

export const INITIAL_CALLS: HotlineCall[] = [
  {
    id: "CALL-110-01",
    ekstensi: "Ext. 204 (Wi-Fi Siswa)",
    lokasi: "Lab Jaringan 2 — Gedung B",
    koordinat: "-6.1524, 106.7312",
    waktu: "Baru saja",
    status: "Berdering",
  },
  {
    id: "CALL-110-02",
    ekstensi: "Ext. 108 (Wi-Fi Guru)",
    lokasi: "Area Kantin Utama",
    koordinat: "-6.1526, 106.7315",
    waktu: "10 menit lalu",
    status: "Selesai",
  },
];
