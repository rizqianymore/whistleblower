import { useEffect, useState } from "react";
import { CalendarIcon, CheckCircle2, Lock, PhoneCall, PhoneOff, Search } from "lucide-react";
import type { Route } from "./+types/lapor";
import { Footer } from "~/components/footer";
import { Navbar } from "~/components/navbar";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Calendar } from "~/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Textarea } from "~/components/ui/textarea";

export function meta({}: Route.MetaArgs) {
  const title = "Kirim & Cek Tiket Laporan - SMK Telkom Jakarta";
  const description =
    "Formulir pelaporan resmi dan pengecekan status tiket laporan untuk warga sekolah SMK Telkom Jakarta.";
  const url = "https://whistleblower.rakarizqi-cv.workers.dev/lapor";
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
    { property: "og:image:alt", content: "Formulir Laporan SMK Telkom Jakarta" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

interface TicketRecord {
  id: string;
  judul: string;
  kategori: string;
  urgensi: string;
  status: string;
  updatedAt: string;
}

const INITIAL_TICKETS: Record<string, TicketRecord> = {
  "WB-2026-01": {
    id: "WB-2026-01",
    judul: "Kerusakan Perangkat di Lab Jaringan",
    kategori: "Kerusakan Fasilitas Sekolah",
    urgensi: "Tinggi",
    status: "Selesai Ditindaklanjuti",
    updatedAt: "18 Nov 2026",
  },
  "WB-2026-02": {
    id: "WB-2026-02",
    judul: "Dugaan Perundungan di Area Kantin",
    kategori: "Perundungan / Bullying",
    urgensi: "Tinggi",
    status: "Dalam Peninjauan",
    updatedAt: "24 Nov 2026",
  },
};

export default function Lapor() {
  const [tickets, setTickets] =
    useState<Record<string, TicketRecord>>(INITIAL_TICKETS);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const [nama, setNama] = useState("");
  const [peran, setPeran] = useState("Siswa");
  const [nomorInduk, setNomorInduk] = useState("");
  const [kategori, setKategori] = useState("Perundungan / Bullying");
  const [urgensi, setUrgensi] = useState("Sedang");
  const [tanggal, setTanggal] = useState<Date | undefined>(undefined);
  const [lokasi, setLokasi] = useState("");
  const [judul, setJudul] = useState("");
  const [kronologi, setKronologi] = useState("");
  const [bukti, setBukti] = useState("");
  const [buktiFile, setBuktiFile] = useState<File | null>(null);

  const [ticketQuery, setTicketQuery] = useState("");
  const [ticketResult, setTicketResult] = useState<TicketRecord | null>(null);
  const [ticketNotFound, setTicketNotFound] = useState(false);

  const [inCall, setInCall] = useState(false);
  const [callSeconds, setCallSeconds] = useState(0);
  const [detectedLocation, setDetectedLocation] = useState<string | null>(null);

  useEffect(() => {
    if (!inCall) return;
    const timer = setInterval(() => setCallSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [inCall]);

  function startHotlineCall() {
    setCallSeconds(0);
    setInCall(true);
    setDetectedLocation("Mendeteksi lokasi...");

    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(4);
          const lng = pos.coords.longitude.toFixed(4);
          setDetectedLocation(`Koordinat: ${lat}, ${lng} (Wi-Fi Sekolah)`);
        },
        () => {
          setDetectedLocation("Area SMK Telkom Jakarta (Deteksi Wi-Fi)");
        },
        { timeout: 4000 }
      );
    } else {
      setDetectedLocation("Area SMK Telkom Jakarta (Deteksi Wi-Fi)");
    }
  }

  function formatDuration(sec: number) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (
      !nama.trim() ||
      !nomorInduk.trim() ||
      !tanggal ||
      !lokasi.trim() ||
      !judul.trim() ||
      !kronologi.trim() ||
      !bukti.trim()
    ) {
      return;
    }

    const code = `WB-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const newTicket: TicketRecord = {
      id: code,
      judul: judul.trim(),
      kategori,
      urgensi,
      status: "Diterima — Menunggu Verifikasi",
      updatedAt: "Baru saja",
    };

    setTickets((prev) => ({ ...prev, [code]: newTicket }));
    setSubmittedCode(code);
    setTicketQuery(code);
    setTicketResult(newTicket);
    setTicketNotFound(false);

    setNama("");
    setNomorInduk("");
    setTanggal(undefined);
    setLokasi("");
    setJudul("");
    setKronologi("");
    setBukti("");
    setBuktiFile(null);
  }

  function handleCheckTicket(e: React.FormEvent) {
    e.preventDefault();
    const normalized = ticketQuery.trim().toUpperCase();
    if (!normalized) return;

    const found = tickets[normalized];
    if (found) {
      setTicketResult(found);
      setTicketNotFound(false);
    } else {
      setTicketResult(null);
      setTicketNotFound(true);
    }
  }

  return (
    <div className="min-h-dvh bg-white text-foreground">
      <Navbar />

      <main className="w-full px-6 py-12 sm:px-10 lg:px-16">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Pusat Pelaporan Anonim
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground">
            Kirim laporan pelanggaran secara aman tanpa identitas, atau periksa
            perkembangan laporan Anda menggunakan kode tiket.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            {submittedCode ? (
              <Card className="border-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <CheckCircle2 className="h-5 w-5" />
                    Laporan Berhasil Dikirim
                  </CardTitle>
                  <CardDescription>
                    Simpan kode tiket berikut untuk memantau status tindak
                    lanjut laporan Anda.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-md border border-border bg-muted/40 p-4 text-center font-mono text-xl font-bold tracking-wider">
                    {submittedCode}
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setSubmittedCode(null)}
                    className="h-10 w-full px-5 text-sm font-medium"
                  >
                    Buat Laporan Baru
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Lock className="h-4 w-4 text-primary" />
                    Formulir Laporan
                  </CardTitle>
                  <CardDescription>
                    Lengkapi seluruh kolom berikut dengan informasi yang jelas
                    dan akurat.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-3">
                      <div className="space-y-2">
                        <label
                          className="block text-sm font-medium"
                          htmlFor="nama"
                        >
                          Nama Pelapor <span className="text-primary">*</span>
                        </label>
                        <Input
                          id="nama"
                          required
                          placeholder="Nama lengkap"
                          value={nama}
                          onChange={(e) => setNama(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          className="block text-sm font-medium"
                          htmlFor="peran"
                        >
                          Status Pelapor <span className="text-primary">*</span>
                        </label>
                        <Select
                          value={peran}
                          onValueChange={(val) => {
                            if (val) setPeran(val);
                          }}
                        >
                          <SelectTrigger id="peran" className="w-full">
                            <SelectValue placeholder="Pilih status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Siswa">Siswa</SelectItem>
                            <SelectItem value="Guru">Guru</SelectItem>
                            <SelectItem value="Staf / Karyawan">
                              Staf / Karyawan
                            </SelectItem>
                            <SelectItem value="Lainnya">Lainnya</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label
                          className="block text-sm font-medium"
                          htmlFor="nomorInduk"
                        >
                          NIS / NIP <span className="text-primary">*</span>
                        </label>
                        <Input
                          id="nomorInduk"
                          required
                          placeholder="Contoh: 12345678"
                          value={nomorInduk}
                          onChange={(e) => setNomorInduk(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          className="block text-sm font-medium"
                          htmlFor="kategori"
                        >
                          Kategori Pelanggaran{" "}
                          <span className="text-primary">*</span>
                        </label>
                        <Select
                          value={kategori}
                          onValueChange={(val) => {
                            if (val) setKategori(val);
                          }}
                        >
                          <SelectTrigger id="kategori" className="w-full">
                            <SelectValue placeholder="Pilih kategori" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Perundungan / Bullying">
                              Perundungan / Bullying
                            </SelectItem>
                            <SelectItem value="Pelanggaran Tata Tertib">
                              Pelanggaran Tata Tertib
                            </SelectItem>
                            <SelectItem value="Kerusakan Fasilitas Sekolah">
                              Kerusakan Fasilitas Sekolah
                            </SelectItem>
                            <SelectItem value="Pungutan Liar / Keuangan">
                              Pungutan Liar / Keuangan
                            </SelectItem>
                            <SelectItem value="Keamanan & Ketertiban Lingkungan">
                              Keamanan & Ketertiban Lingkungan
                            </SelectItem>
                            <SelectItem value="Lainnya">Lainnya</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label
                          className="block text-sm font-medium"
                          htmlFor="urgensi"
                        >
                          Tingkat Urgensi{" "}
                          <span className="text-primary">*</span>
                        </label>
                        <Select
                          value={urgensi}
                          onValueChange={(val) => {
                            if (val) setUrgensi(val);
                          }}
                        >
                          <SelectTrigger id="urgensi" className="w-full">
                            <SelectValue placeholder="Pilih urgensi" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Rendah">Rendah</SelectItem>
                            <SelectItem value="Sedang">Sedang</SelectItem>
                            <SelectItem value="Tinggi">
                              Tinggi / Mendesak
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          className="block text-sm font-medium"
                          htmlFor="tanggal"
                        >
                          Tanggal Kejadian{" "}
                          <span className="text-primary">*</span>
                        </label>
                        <Popover>
                          <PopoverTrigger
                            render={
                              <Button
                                id="tanggal"
                                type="button"
                                variant="outline"
                                className="h-10 w-full justify-start px-3 text-left font-normal"
                              >
                                <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                                {tanggal ? (
                                  new Intl.DateTimeFormat("id-ID", {
                                    dateStyle: "long",
                                  }).format(tanggal)
                                ) : (
                                  <span className="text-muted-foreground">
                                    Pilih tanggal kejadian
                                  </span>
                                )}
                              </Button>
                            }
                          />
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={tanggal}
                              onSelect={setTanggal}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2">
                        <label
                          className="block text-sm font-medium"
                          htmlFor="lokasi"
                        >
                          Lokasi / Unit Terkait{" "}
                          <span className="text-primary">*</span>
                        </label>
                        <Input
                          id="lokasi"
                          required
                          placeholder="Contoh: Ruang Kelas / Lab Jaringan / Kantin"
                          value={lokasi}
                          onChange={(e) => setLokasi(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        className="block text-sm font-medium"
                        htmlFor="judul"
                      >
                        Judul Singkat Laporan{" "}
                        <span className="text-primary">*</span>
                      </label>
                      <Input
                        id="judul"
                        required
                        placeholder="Contoh: Dugaan penyimpangan prosedur pengadaan"
                        value={judul}
                        onChange={(e) => setJudul(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        className="block text-sm font-medium"
                        htmlFor="kronologi"
                      >
                        Kronologi Lengkap{" "}
                        <span className="text-primary">*</span>
                      </label>
                      <Textarea
                        id="kronologi"
                        required
                        rows={5}
                        placeholder="Jelaskan siapa, apa yang terjadi, kapan, dan bagaimana kejadian berlangsung..."
                        value={kronologi}
                        onChange={(e) => setKronologi(e.target.value)}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          className="block text-sm font-medium"
                          htmlFor="bukti"
                        >
                          Tautan / Catatan Bukti{" "}
                          <span className="text-primary">*</span>
                        </label>
                        <Input
                          id="bukti"
                          required
                          placeholder="URL dokumen pendukung atau keterangan saksi"
                          value={bukti}
                          onChange={(e) => setBukti(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          className="block text-sm font-medium"
                          htmlFor="bukti-file"
                        >
                          Unggah File Bukti (Foto / PDF)
                        </label>
                        <Input
                          id="bukti-file"
                          type="file"
                          accept="image/*,.pdf,.mp3,.mp4"
                          onChange={(e) =>
                            setBuktiFile(e.target.files?.[0] ?? null)
                          }
                        />
                        {buktiFile && (
                          <p className="text-xs text-muted-foreground">
                            File dipilih: {buktiFile.name} (
                            {Math.round(buktiFile.size / 1024)} KB)
                          </p>
                        )}
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="h-10 w-full px-5 text-sm font-medium"
                    >
                      Kirim Laporan Anonim
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Search className="h-4 w-4 text-primary" />
                  Cek Status Tiket
                </CardTitle>
                <CardDescription>
                  Masukkan kode tiket Anda (contoh:{" "}
                  <span className="font-mono">WB-2026-01</span>).
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleCheckTicket} className="flex gap-2">
                  <Input
                    placeholder="Contoh: WB-2026-01"
                    value={ticketQuery}
                    onChange={(e) => setTicketQuery(e.target.value)}
                    aria-label="Kode tiket laporan"
                  />
                  <Button
                    type="submit"
                    className="h-10 shrink-0 px-5 text-sm font-medium"
                  >
                    Cek Tiket
                  </Button>
                </form>

                {ticketResult && (
                  <div className="space-y-3 rounded-md border border-border p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-foreground">
                        {ticketResult.id}
                      </span>
                      <Badge>{ticketResult.status}</Badge>
                    </div>
                    <p className="text-sm font-medium text-foreground">
                      {ticketResult.judul}
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <span>Kategori: {ticketResult.kategori}</span>
                      <span>·</span>
                      <span>Urgensi: {ticketResult.urgensi}</span>
                      <span>·</span>
                      <span>Diperbarui: {ticketResult.updatedAt}</span>
                    </div>
                  </div>
                )}

                {ticketNotFound && (
                  <p className="rounded-md border border-primary/30 bg-primary/5 p-3 text-sm text-primary">
                    Kode tiket tidak ditemukan. Periksa kembali penulisan kode
                    Anda.
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className="border-primary/30">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <PhoneCall className="h-4 w-4 text-primary" />
                    Hotline 110 (Wi-Fi Sekolah)
                  </CardTitle>
                  <Badge variant={inCall ? "default" : "outline"}>
                    {inCall ? `Terhubung ${formatDuration(callSeconds)}` : "Ekstensi 110"}
                  </Badge>
                </div>
                <CardDescription>
                  Panggilan suara darurat langsung ke Tim Pengawas melalui
                  jaringan Wi-Fi MiniSIPServer sekolah.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <ol className="space-y-1 text-xs text-muted-foreground">
                  <li>1. Pastikan HP atau laptop terhubung ke Wi-Fi sekolah.</li>
                  <li>2. Klik tombol Panggil 110 di bawah ini.</li>
                  <li>3. Tunggu hingga tim pengawas sekolah menjawab.</li>
                </ol>
                {inCall && detectedLocation && (
                  <p className="rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-xs text-primary">
                    Lokasi terdeteksi: {detectedLocation}
                  </p>
                )}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href="sip:110@192.168.1.100"
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-input bg-white px-4 text-sm font-medium transition-colors hover:bg-muted"
                >
                  <PhoneCall className="h-4 w-4 text-primary" />
                  Buka Softphone
                </a>
                {inCall ? (
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => {
                      setInCall(false);
                      setCallSeconds(0);
                      setDetectedLocation(null);
                    }}
                    className="h-10 w-full gap-2 px-4 text-sm font-medium"
                  >
                    <PhoneOff className="h-4 w-4" />
                    Akhiri ({formatDuration(callSeconds)})
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={startHotlineCall}
                    className="h-10 w-full gap-2 px-4 text-sm font-medium"
                  >
                    <PhoneCall className="h-4 w-4" />
                    Panggil 110
                  </Button>
                )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Panduan Pelaporan</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3 text-sm text-muted-foreground">
                  <li>
                    <span className="font-semibold text-foreground">
                      1. Isi fakta secara objektif.
                    </span>{" "}
                    Sertakan kronologi, waktu, dan unit terkait agar tim dapat
                    memverifikasi laporan.
                  </li>
                  <li>
                    <span className="font-semibold text-foreground">
                      2. Simpan kode tiket.
                    </span>{" "}
                    Setelah mengirim, Anda akan menerima kode unik sebagai
                    satu-satunya akses pelacakan.
                  </li>
                  <li>
                    <span className="font-semibold text-foreground">
                      3. Pantau secara berkala.
                    </span>{" "}
                    Gunakan panel Cek Status Tiket di atas untuk melihat
                    perkembangan investigasi.
                  </li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
