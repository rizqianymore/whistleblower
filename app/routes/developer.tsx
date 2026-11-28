import type { Route } from "./+types/developer";
import { Footer } from "~/components/footer";
import { Navbar } from "~/components/navbar";

export function meta({ }: Route.MetaArgs) {
  const title = "Informasi Pengembang - SMK Telkom Jakarta";
  const description =
    "Profil pengembang dan latar belakang pembuatan sistem Saluran Pelaporan SMK Telkom Jakarta.";
  const url = "https://whistleblower.rakarizqi-cv.workers.dev/developer";
  const image = "https://whistleblower.rakarizqi-cv.workers.dev/developer.png";

  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow" },
    { property: "og:site_name", content: "SMK Telkom Jakarta" },
    { property: "og:locale", content: "id_ID" },
    { property: "og:type", content: "profile" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: "Raka Rizqi A.S - Profil Pengembang" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

export default function Developer() {
  return (
    <div className="min-h-dvh bg-white text-foreground">
      <Navbar />

      <main className="w-full px-6 py-10 sm:px-10 lg:px-16">
        <div className="w-full space-y-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Informasi Pengembang
          </h1>

          <section className="flex flex-col gap-8 md:flex-row md:items-start lg:gap-10">
            <div className="w-full shrink-0 md:w-80 lg:w-96">
              <img
                src="/developer.png"
                alt="Raka Rizqi A.S, siswa Angkatan 33 SMK Telkom Jakarta"
                className="h-auto w-full rounded-2xl border border-border object-cover shadow-xs"
              />
            </div>

            <div className="flex-1 space-y-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    Raka Rizqi A.S
                  </h2>
                  <a
                    href="https://github.com/rizqianymore"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-slate-50 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-white hover:text-primary"
                  >
                    <svg
                      role="img"
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    <span>rizqianymore</span>
                  </a>
                </div>
                <p className="text-sm font-medium text-primary">
                  Siswa Angkatan 33 · SMK Telkom Jakarta
                </p>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Halo, saya Raka Rizqi A.S, siswa Angkatan 33 SMK Telkom Jakarta.
                  Platform Whistleblower ini saya rancang dan bangun sebagai ruang
                  pengaduan digital yang aman, terstruktur, dan ramah bagi
                  seluruh ekosistem sekolah—mulai dari siswa, tenaga pendidik,
                  hingga staf manajemen.
                </p>
                <p>
                  Ide awal pengembangan sistem ini berakar dari permasalahan nyata di
                  lapangan: masih banyak siswa atau warga sekolah yang ragu maupun
                  takut melapor ketika menghadapi kasus perundungan, pelanggaran tata
                  tertib, ataupun kendala sarana prasarana sekolah karena khawatir
                  akan privasi mereka atau merasa aduan mereka berakhir tanpa kejelasan.
                </p>
                <p>
                  Oleh karena itu, sistem ini dikembangkan dengan arsitektur privasi
                  terenkripsi berbasis kode tiket unik tanpa mengharuskan pelapor
                  membagikan identitas pribadi mereka. Setiap tahapan investigasi,
                  mulai dari verifikasi bukti hingga penetapan tindakan, dapat
                  dipantau mandiri secara real-time melalui pelacakan status laporan.
                </p>
                <p>
                  Selain jalur pelaporan teks dan unggahan bukti, platform ini juga
                  terintegrasi dengan infrastruktur Hotline 110 darurat berbasis VoIP
                  (MiniSIPServer &amp; WebRTC) yang berjalan langsung melalui jaringan Wi-Fi
                  internal sekolah, memungkinkan komunikasi cepat dan bebas pulsa ketika
                  terjadi situasi darurat di area lingkungan sekolah.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
