export interface FooterLink {
  label: string;
  href: string;
}

export const CONTACT_INFO = {
  tagline:
    "Bersama SMK Telkom Jakarta, jadilah generasi tangguh, berakhlak, dan berwawasan digital.",
  email: "informasi@smktelkom-jkt.sch.id",
  phone: "(021) 5442600",
  address: "Jl. Daan Mogot KM. 11, Cengkareng, Jakarta Barat, DKI Jakarta",
  copyright: "Copyright © 2025 All right reserved | SMK Telkom Jakarta",
};

export const MENU_UTAMA: FooterLink[] = [
  { label: "Beranda", href: "https://smktelkom-jkt.sch.id/" },
  { label: "Profil Sekolah", href: "https://smktelkom-jkt.sch.id/profil" },    
  { label: "Profil Jurusan", href: "https://smktelkom-jkt.sch.id/jurusan" },
  { label: "Berita", href: "https://smktelkom-jkt.sch.id/berita" },
  { label: "Fasilitas & Lab", href: "https://smktelkom-jkt.sch.id/fasilitas" },
  { label: "PPDB", href: "https://smktelkom-jkt.sch.id/ppdb" },
];

export const APLIKASI_SISWA: FooterLink[] = [
  { label: "MyLMS", href: "https://mylms.telkomschools.sch.id/" },
  { label: "SiAkad", href: "https://siakad.smktelkom-jkt.sch.id/" },
  { label: "Portal Siswa", href: "https://smktelkom-jkt.sch.id/" },
];

export const BERITA_SEKOLAH: FooterLink[] = [
  { label: "Kegiatan Sekolah", href: "https://smktelkom-jkt.sch.id/berita" },
  { label: "Prestasi", href: "https://smktelkom-jkt.sch.id/berita" },
  { label: "Pengumuman", href: "https://smktelkom-jkt.sch.id/berita" },
  { label: "Kemitraan & Kerja Sama", href: "https://smktelkom-jkt.sch.id/berita" },
  { label: "Karya & Inovasi Siswa", href: "https://smktelkom-jkt.sch.id/berita" },
  { label: "Alumni", href: "https://smktelkom-jkt.sch.id/berita" },
];
