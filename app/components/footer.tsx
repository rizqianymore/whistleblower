import { Link } from "react-router";
import { Mail, Phone } from "lucide-react";
import {
  APLIKASI_SISWA,
  BERITA_SEKOLAH,
  CONTACT_INFO,
  MENU_UTAMA,
} from "./footer-data";
import { FooterLinkColumn } from "./footer-link-column";
import { FooterStats } from "./footer-stats";

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-white">
      <div className="w-full px-6 py-12 sm:px-10 lg:px-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center">
              <img
                src="/telkomschools-jkt.png"
                alt="Logo SMK Telkom Jakarta"
                className="h-10 w-auto object-contain"
              />
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {CONTACT_INFO.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <img
                src="/logo-sra.png"
                alt="Logo Satuan Pendidikan Ramah Anak (SRA)"
                className="h-14 w-auto object-contain"
              />
              <img
                src="/logo-kemendikbud.png"
                alt="Logo Tut Wuri Handayani Kemendikbudristek"
                className="h-12 w-auto object-contain"
              />
            </div>

            <div className="space-y-2 pt-1 text-sm text-muted-foreground">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/-/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterLinkColumn title="Menu Utama" links={MENU_UTAMA} />
          </div>

          <div className="lg:col-span-2">
            <FooterLinkColumn title="Aplikasi Siswa" links={APLIKASI_SISWA} />
          </div>

          <div className="lg:col-span-2">
            <FooterLinkColumn title="Berita Sekolah" links={BERITA_SEKOLAH} />
          </div>

          <div className="lg:col-span-2">
            <FooterStats />
          </div>
        </div>
      </div>

      <div className="border-t border-border px-6 py-5 text-sm text-muted-foreground sm:px-10 lg:px-16">
        Copyright © 2025 All right reserved |{" "}
        <Link
          to="/developer"
          className="font-medium text-foreground transition-colors hover:text-primary"
        >
          SMK Telkom Jakarta
        </Link>
      </div>
    </footer>
  );
}
