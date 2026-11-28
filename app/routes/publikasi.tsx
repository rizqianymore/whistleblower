import type { Route } from "./+types/publikasi";
import { Navbar } from "~/components/navbar";
import { Footer } from "~/components/footer";
import { Badge } from "~/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Separator } from "~/components/ui/separator";

export function meta({}: Route.MetaArgs) {
  const title = "Publikasi Laporan - SMK Telkom Jakarta";
  const description =
    "Daftar ringkasan laporan yang telah diverifikasi dan selesai ditindaklanjuti di lingkungan SMK Telkom Jakarta.";
  const url = "https://whistleblower.rakarizqi-cv.workers.dev/publikasi";
  const image = "https://whistleblower.rakarizqi-cv.workers.dev/hero-students.png";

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
    { property: "og:image:alt", content: "Publikasi Laporan SMK Telkom Jakarta" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

const PUBLICATIONS = [
  {
    id: "PUB-2026-01",
    date: "18 Nov 2026",
    category: "Penyalahgunaan Dana",
    status: "Selesai Ditindaklanjuti",
    title: "Audit Internal Pengadaan Vendor Q3",
    summary:
      "Ringkasan hasil verifikasi atas laporan ketidaksesuaian prosedur pengadaan. Seluruh data pelapor telah disamarkan.",
  },
  {
    id: "PUB-2026-02",
    date: "04 Nov 2026",
    category: "Pelanggaran Etika",
    status: "Dalam Peninjauan",
    title: "Evaluasi Kepatuhan Standar Operasional Unit Layanan",
    summary:
      "Laporan telah diterima dan sedang dalam tahap klarifikasi oleh tim independen.",
  },
  {
    id: "PUB-2026-03",
    date: "21 Okt 2026",
    category: "Konflik Kepentingan",
    status: "Selesai Ditindaklanjuti",
    title: "Penyesuaian Kebijakan Seleksi Mitra Eksternal",
    summary:
      "Tindak lanjut berupa pembaruan mekanisme deklarasi konflik kepentingan bagi pengambil keputusan.",
  },
];

export default function Publikasi() {
  return (
    <div className="min-h-dvh bg-white text-foreground">
      <Navbar />

      <main className="w-full px-6 py-12 sm:px-10 lg:px-16">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Publikasi Laporan
          </h1>
          <p className="text-base text-muted-foreground">
            Daftar ringkasan laporan yang telah diverifikasi dan dipublikasikan
            secara terbuka.
          </p>
        </div>

        <div className="space-y-4">
          {PUBLICATIONS.map((item) => (
            <Card key={item.id}>
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">
                      {item.id}
                    </span>
                    <Badge variant="secondary">{item.category}</Badge>
                  </div>
                  <Badge
                    variant={
                      item.status === "Selesai Ditindaklanjuti"
                        ? "default"
                        : "outline"
                    }
                  >
                    {item.status}
                  </Badge>
                </div>
                <CardTitle className="pt-2 text-lg">{item.title}</CardTitle>
                <CardDescription>{item.date}</CardDescription>
              </CardHeader>
              <Separator />
              <CardContent className="pt-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
