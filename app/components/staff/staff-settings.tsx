import { LogOut } from "lucide-react";
import { INITIAL_STAFF_TEAM, type StaffTab } from "../staff-data";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Input } from "../ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

interface StaffSettingsProps {
  activeTab: StaffTab;
  staffEmail: string;
  categories: string[];
  setCategories: React.Dispatch<React.SetStateAction<string[]>>;
  newCategory: string;
  setNewCategory: (v: string) => void;
  locations: string[];
  setLocations: React.Dispatch<React.SetStateAction<string[]>>;
  newLocation: string;
  setNewLocation: (v: string) => void;
  logs: string[];
  autoNotify: boolean;
  setAutoNotify: React.Dispatch<React.SetStateAction<boolean>>;
  anonymousMode: boolean;
  setAnonymousMode: React.Dispatch<React.SetStateAction<boolean>>;
  sipWssUrl: string;
  setSipWssUrl: (v: string) => void;
  sipExt: string;
  setSipExt: (v: string) => void;
  onLogout: () => void;
}

export function StaffSettings(props: StaffSettingsProps) {
  const {
    activeTab,
    staffEmail,
    categories,
    setCategories,
    newCategory,
    setNewCategory,
    locations,
    setLocations,
    newLocation,
    setNewLocation,
    logs,
    autoNotify,
    setAutoNotify,
    anonymousMode,
    setAnonymousMode,
    sipWssUrl,
    setSipWssUrl,
    sipExt,
    setSipExt,
    onLogout,
  } = props;

  if (activeTab === "kategori") {
    return (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Kategori Pelanggaran
          </h1>
          <p className="text-sm text-muted-foreground">
            Kelola daftar kategori yang tersedia pada formulir pelaporan.
          </p>
        </div>
        <Card>
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg">Daftar Kategori</CardTitle>
              <CardDescription>
                Menampilkan {categories.length} kategori pelanggaran.
              </CardDescription>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newCategory.trim()) return;
                setCategories((prev) => [...prev, newCategory.trim()]);
                setNewCategory("");
              }}
              className="flex w-full gap-2 sm:w-auto"
            >
              <Input
                placeholder="Tambah kategori baru..."
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="sm:w-64"
              />
              <Button
                type="submit"
                className="h-10 shrink-0 px-5 text-sm font-medium"
              >
                Tambah
              </Button>
            </form>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Kategori</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((cat) => (
                    <TableRow key={cat}>
                      <TableCell className="font-medium">{cat}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setCategories((prev) =>
                              prev.filter((c) => c !== cat)
                            )
                          }
                        >
                          Hapus
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (activeTab === "lokasi") {
    return (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Unit &amp; Lokasi Sekolah
          </h1>
          <p className="text-sm text-muted-foreground">
            Daftar area dan unit SMK Telkom Jakarta untuk pemetaan laporan.
          </p>
        </div>
        <Card>
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg">Daftar Unit &amp; Lokasi</CardTitle>
              <CardDescription>
                Menampilkan {locations.length} unit/lokasi sekolah.
              </CardDescription>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newLocation.trim()) return;
                setLocations((prev) => [...prev, newLocation.trim()]);
                setNewLocation("");
              }}
              className="flex w-full gap-2 sm:w-auto"
            >
              <Input
                placeholder="Tambah lokasi atau unit..."
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                className="sm:w-64"
              />
              <Button
                type="submit"
                className="h-10 shrink-0 px-5 text-sm font-medium"
              >
                Tambah
              </Button>
            </form>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Unit / Lokasi</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {locations.map((loc) => (
                    <TableRow key={loc}>
                      <TableCell className="font-medium">{loc}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setLocations((prev) =>
                              prev.filter((l) => l !== loc)
                            )
                          }
                        >
                          Hapus
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (activeTab === "tim") {
    return (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Manajemen Tim Staf
          </h1>
          <p className="text-sm text-muted-foreground">
            Anggota tim pengawas internal SMK Telkom Jakarta.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Daftar Tim Pengawas</CardTitle>
            <CardDescription>
              Menampilkan {INITIAL_STAFF_TEAM.length} anggota tim aktif.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>NIP</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Telepon</TableHead>
                    <TableHead>Peran</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {INITIAL_STAFF_TEAM.map((member) => (
                    <TableRow key={member.email}>
                      <TableCell className="font-medium">
                        {member.nama}
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        {member.nip}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {member.unit}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {member.email}
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {member.telepon}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{member.peran}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge>{member.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (activeTab === "log") {
    return (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Log Aktivitas
          </h1>
          <p className="text-sm text-muted-foreground">
            Riwayat perubahan status, penugasan, dan verifikasi sistem.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Riwayat Sistem</CardTitle>
            <CardDescription>
              Menampilkan {logs.length} catatan aktivitas terbaru.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Waktu</TableHead>
                    <TableHead>Aktivitas</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.map((entry, idx) => {
                    const [waktu, ...rest] = entry.split(" — ");
                    const aktivitas = rest.join(" — ") || entry;
                    return (
                      <TableRow key={idx}>
                        <TableCell className="whitespace-nowrap font-mono text-xs text-muted-foreground">
                          {waktu}
                        </TableCell>
                        <TableCell className="font-medium">
                          {aktivitas}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (activeTab === "pengaturan") {
    return (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Pengaturan Sistem
          </h1>
          <p className="text-sm text-muted-foreground">
            Konfigurasi notifikasi dan privasi saluran pelaporan.
          </p>
        </div>
        <Card className="max-w-xl">
          <CardContent className="space-y-4 pt-6 text-sm">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span>Notifikasi Laporan Masuk</span>
              <Button
                variant={autoNotify ? "default" : "outline"}
                onClick={() => setAutoNotify((v) => !v)}
                className="h-10 px-4 text-sm font-medium"
              >
                {autoNotify ? "Aktif" : "Nonaktif"}
              </Button>
            </div>
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span>Mode Privasi Pelapor</span>
              <Button
                variant={anonymousMode ? "default" : "outline"}
                onClick={() => setAnonymousMode((v) => !v)}
                className="h-10 px-4 text-sm font-medium"
              >
                {anonymousMode ? "Aktif" : "Nonaktif"}
              </Button>
            </div>
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">
                    Bridge WebRTC MiniSIPServer (Hotline 110)
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Konfigurasi WebSocket WSS untuk panggilan suara langsung
                    dari browser.
                  </p>
                </div>
                <Badge variant="outline">Siap (Wi-Fi Lokal)</Badge>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs text-muted-foreground">
                    Alamat WebSocket (WSS)
                  </label>
                  <Input
                    value={sipWssUrl}
                    onChange={(e) => setSipWssUrl(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">
                    Ekstensi Darurat
                  </label>
                  <Input
                    value={sipExt}
                    onChange={(e) => setSipExt(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight">
          Akun &amp; Akses
        </h1>
        <p className="text-sm text-muted-foreground">
          Informasi sesi aktif tim pengawas.
        </p>
      </div>
      <Card className="max-w-xl">
        <CardContent className="space-y-4 pt-6 text-sm">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="text-muted-foreground">Email Aktif</span>
            <span className="font-medium">{staffEmail}</span>
          </div>
          <Button
            variant="outline"
            onClick={onLogout}
            className="h-10 gap-2 px-5 text-sm font-medium"
          >
            <LogOut className="h-4 w-4" />
            Keluar dari Portal
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
