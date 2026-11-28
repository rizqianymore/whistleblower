import { Link } from "react-router";
import { HeartHandshake, ShieldCheck } from "lucide-react";
import type { Route } from "./+types/home";
import { Footer } from "~/components/footer";
import { Navbar } from "~/components/navbar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion";
import { buttonVariants } from "~/components/ui/button";

export function meta({ }: Route.MetaArgs) {
  const title = "Saluran Pelaporan & Whistleblower - SMK Telkom Jakarta";
  const description =
    "Saluran pelaporan resmi SMK Telkom Jakarta bagi siswa, guru, dan staf untuk melaporkan pelanggaran, perundungan, atau kerusakan fasilitas secara aman.";
  const url = "https://whistleblower.rakarizqi-cv.workers.dev";
  const image = `${url}/hero-students.png`;

  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow" },
    { property: "og:site_name", content: "SMK Telkom Jakarta" },
    { property: "og:locale", content: "id_ID" },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: "Ilustrasi Siswa SMK Telkom Jakarta" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

export default function Home() {
  return (
    <div className="min-h-dvh bg-white text-foreground">
      <Navbar />

      <main className="flex min-h-[calc(100dvh-4rem)] w-full items-center bg-white px-6 py-12 sm:px-10 lg:px-16">
        <div className="grid w-full gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sm font-medium text-primary">
              <span className="h-4 w-1 rounded-full bg-primary" />
              SMK Telkom Jakarta · Saluran Pelaporan Internal
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.14]">
              Laporkan pelanggaran dengan aman tanpa meninggalkan jejak identitas.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Setiap laporan diterima secara rahasia, diverifikasi oleh tim
              independen sekolah, dan dapat dipantau melalui kode tiket unik.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link
                to="/lapor"
                className={buttonVariants({
                  className: "h-10 px-5 text-sm font-medium",
                })}
              >
                Kirim Laporan
              </Link>
              <Link
                to="/publikasi"
                className={buttonVariants({
                  variant: "outline",
                  className: "h-10 bg-white px-5 text-sm font-medium",
                })}
              >
                Lihat Publikasi
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-5 lg:justify-start">
            <img
              src="/hero-students.png"
              alt="Ilustrasi 3D siswa SMK Telkom Jakarta dengan almamater merah marun"
              className="h-auto w-full max-w-lg object-contain"
            />
          </div>
        </div>
      </main>

      <section className="w-full bg-white px-6 py-16 sm:px-10 lg:px-16">
        <div className="mb-10 max-w-2xl space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Alur Pelaporan
          </h2>
          <p className="text-base text-muted-foreground">
            Tiga langkah sederhana untuk menyampaikan laporan dan memantau
            tindak lanjutnya.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          <div className="relative flex gap-4 md:flex-col md:gap-4">
            <div className="flex flex-col items-center md:flex-row md:items-center">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                01
              </span>
              <div className="mt-2 h-full w-px bg-border md:mt-0 md:ml-3 md:h-px md:w-full" />
            </div>
            <div className="space-y-1.5 pb-2 md:pb-0">
              <h3 className="text-lg font-semibold text-foreground">
                Isi Formulir Laporan
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Sampaikan kronologi kejadian, kategori, lokasi, dan bukti
                pendukung secara jelas melalui halaman Lapor.
              </p>
            </div>
          </div>

          <div className="relative flex gap-4 md:flex-col md:gap-4">
            <div className="flex flex-col items-center md:flex-row md:items-center">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-white text-sm font-semibold text-primary">
                02
              </span>
              <div className="mt-2 h-full w-px bg-border md:mt-0 md:ml-3 md:h-px md:w-full" />
            </div>
            <div className="space-y-1.5 pb-2 md:pb-0">
              <h3 className="text-lg font-semibold text-foreground">
                Simpan Kode Tiket
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Setelah mengirim laporan, sistem akan memberikan kode tiket unik
                sebagai akses pelacakan Anda.
              </p>
            </div>
          </div>

          <div className="relative flex gap-4 md:flex-col md:gap-4">
            <div className="flex flex-col items-center md:flex-row md:items-center">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-white text-sm font-semibold text-primary">
                03
              </span>
              <div className="mt-2 h-full w-px bg-border md:mt-0 md:ml-3 md:h-px md:w-full" />
            </div>
            <div className="space-y-1.5 pb-2 md:pb-0">
              <h3 className="text-lg font-semibold text-foreground">
                Pantau Tindak Lanjut
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Masukkan kode tiket di panel Cek Status Tiket untuk melihat
                perkembangan verifikasi dari tim sekolah.
              </p>
            </div>
          </div>

          <div className="relative flex gap-4 md:flex-col md:gap-4">
            <div className="flex flex-col items-center md:flex-row md:items-center">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-white text-sm font-semibold text-primary">
                04
              </span>
              <div className="mt-2 h-full w-px bg-border md:mt-0 md:ml-3 md:h-px md:w-full" />
            </div>
            <div className="space-y-1.5 pb-2 md:pb-0">
              <h3 className="text-lg font-semibold text-foreground">
                Verifikasi &amp; Telaah
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Tim pengawas internal memeriksa kelengkapan fakta dan bukti
                laporan secara objektif dan rahasia.
              </p>
            </div>
          </div>

          <div className="relative flex gap-4 md:flex-col md:gap-4">
            <div className="flex flex-col items-center md:flex-row md:items-center">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-white text-sm font-semibold text-primary">
                05
              </span>
              <div className="mt-2 h-full w-px bg-border md:mt-0 md:ml-3 md:h-px md:w-full" />
            </div>
            <div className="space-y-1.5 pb-2 md:pb-0">
              <h3 className="text-lg font-semibold text-foreground">
                Penanganan Kasus
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Unit terkait menindaklanjuti laporan sesuai prosedur tata tertib
                dan kebijakan sekolah yang berlaku.
              </p>
            </div>
          </div>

          <div className="relative flex gap-4 md:flex-col md:gap-4">
            <div className="flex flex-col items-center md:flex-row md:items-center">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-white text-sm font-semibold text-primary">
                06
              </span>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-lg font-semibold text-foreground">
                Publikasi Ringkasan
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Hasil penanganan yang telah selesai dipublikasikan di halaman
                Publikasi dengan identitas pelapor tetap disamarkan.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-6 py-16 sm:px-10 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Siapa yang Menjalankan
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-8">
            <p className="text-base leading-relaxed text-muted-foreground">
              Saluran pelaporan ini dikelola secara independen oleh{" "}
              <span className="font-medium text-foreground">
                Tim Pengawas &amp; Penanganan Laporan Internal SMK Telkom
                Jakarta
              </span>
              . Tim ini terdiri dari perwakilan manajemen sekolah, unit
              bimbingan konseling (BK), serta tim penjaminan mutu yang bekerja
              secara objektif dan terpisah dari kepentingan pribadi.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Setiap laporan yang masuk ditelaah terlebih dahulu untuk
              memastikan kejelasan fakta, menjaga kerahasiaan pelapor, dan
              menentukan langkah tindak lanjut yang tepat sesuai tata tertib
              serta standar etika lingkungan sekolah.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-6 py-16 sm:px-10 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Mengapa Ini Dibuat
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-8">
            <p className="text-base leading-relaxed text-muted-foreground">
              Saluran ini hadir agar{" "}
              <span className="font-medium text-foreground">
                siswa, guru, maupun staf
              </span>{" "}
              dapat melaporkan perundungan, pelanggaran tata tertib, kerusakan
              fasilitas, hingga kendala layanan sekolah tanpa rasa khawatir.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Dengan kode tiket dan ringkasan kasus yang telah selesai, setiap
              laporan tercatat dengan jelas dan menjadi dasar perbaikan nyata
              di lingkungan SMK Telkom Jakarta.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-6 py-16 sm:px-10 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Pertanyaan Umum
            </h2>
            <p className="text-base text-muted-foreground">
              Informasi singkat mengenai keamanan dan penggunaan saluran
              pelaporan SMK Telkom Jakarta.
            </p>
          </div>

          <div className="lg:col-span-8">
            <Accordion className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left text-base font-medium">
                  Siapa saja yang dapat mengirim laporan?
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  Seluruh warga SMK Telkom Jakarta—baik siswa, guru, maupun
                  staf/karyawan—dapat mengirimkan laporan melalui formulir resmi
                  di halaman Lapor.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left text-base font-medium">
                  Bagaimana cara memantau status laporan yang sudah dikirim?
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  Gunakan kode tiket unik yang muncul setelah Anda mengirim
                  laporan, lalu masukkan kode tersebut pada panel Cek Status
                  Tiket di halaman Lapor.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left text-base font-medium">
                  Apakah laporan yang selesai akan dipublikasikan?
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  Ringkasan kasus yang telah diverifikasi dan selesai
                  ditindaklanjuti dapat dilihat di halaman Publikasi dengan
                  identitas pelapor tetap disamarkan.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left text-base font-medium">
                  Apakah identitas pelapor dijamin kerahasiaannya?
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  Ya. Data pelapor hanya digunakan untuk keperluan verifikasi
                  internal oleh tim pengawas dan tidak pernah ditampilkan ke
                  publik.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left text-base font-medium">
                  Jenis pelanggaran apa saja yang bisa dilaporkan?
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  Anda dapat melaporkan perundungan (bullying), pelanggaran tata
                  tertib, kerusakan fasilitas sekolah, pungutan liar, hingga
                  kendala keamanan lingkungan sekolah.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger className="text-left text-base font-medium">
                  Bagaimana prioritas penanganan laporan ditentukan?
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  Laporan dengan tingkat urgensi tinggi diprioritaskan untuk
                  segera ditelaah oleh tim pengawas agar dapat ditangani lebih
                  cepat.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-6 py-16 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-6 rounded-lg border border-border p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Siap menyampaikan laporan atau mengecek tiket?
            </h2>
            <p className="text-base text-muted-foreground">
              Gunakan formulir pelaporan resmi SMK Telkom Jakarta atau hubungi
              Hotline 110 melalui jaringan Wi-Fi sekolah.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/lapor"
              className={buttonVariants({
                className: "h-10 px-5 text-sm font-medium",
              })}
            >
              Kirim Laporan
            </Link>
            <Link
              to="/publikasi"
              className={buttonVariants({
                variant: "outline",
                className: "h-10 bg-white px-5 text-sm font-medium",
              })}
            >
              Lihat Publikasi
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
