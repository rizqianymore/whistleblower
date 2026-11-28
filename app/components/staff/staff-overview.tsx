import type { StaffReport } from "../staff-data";
import { Badge } from "../ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

export function StaffOverview({
  reports,
  logs,
}: {
  reports: StaffReport[];
  logs: string[];
}) {
  const totalCount = reports.length;
  const reviewCount = reports.filter(
    (r) => r.status === "Dalam Peninjauan"
  ).length;
  const urgentCount = reports.filter((r) => r.urgensi === "Tinggi").length;
  const doneCount = reports.filter(
    (r) => r.status === "Selesai Ditindaklanjuti"
  ).length;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight">
          Ringkasan Eksekutif
        </h1>
        <p className="text-sm text-muted-foreground">
          Gambaran umum laporan masuk, tingkat urgensi, dan progres penanganan
          SMK Telkom Jakarta.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Laporan</CardDescription>
            <CardTitle className="text-3xl">{totalCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Urgensi Tinggi</CardDescription>
            <CardTitle className="text-3xl text-primary">
              {urgentCount}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Dalam Peninjauan</CardDescription>
            <CardTitle className="text-3xl">{reviewCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Selesai</CardDescription>
            <CardTitle className="text-3xl">{doneCount}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Laporan Terbaru</CardTitle>
            <CardDescription>
              Ringkasan tiket yang paling baru masuk ke sistem.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Judul Laporan</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {item.judul}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline">{item.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Aktivitas Terakhir</CardTitle>
            <CardDescription>
              Catatan perubahan status dan penugasan tim.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5 text-sm">
            {logs.slice(0, 5).map((entry, idx) => (
              <div
                key={idx}
                className="rounded-md border border-border px-3.5 py-2.5 text-muted-foreground"
              >
                {entry}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function StaffAnalytics({
  reports,
  categories,
}: {
  reports: StaffReport[];
  categories: string[];
}) {
  const totalCount = reports.length;
  const urgentCount = reports.filter((r) => r.urgensi === "Tinggi").length;
  const doneCount = reports.filter(
    (r) => r.status === "Selesai Ditindaklanjuti"
  ).length;
  const completionPct = totalCount
    ? Math.round((doneCount / totalCount) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight">
          Statistik &amp; Analitik
        </h1>
        <p className="text-sm text-muted-foreground">
          Sebaran laporan berdasarkan peran pelapor dan kategori pelanggaran.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Laporan</CardDescription>
            <CardTitle className="text-3xl">{totalCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Tingkat Penyelesaian</CardDescription>
            <CardTitle className="text-3xl text-primary">
              {completionPct}%
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Urgensi Tinggi</CardDescription>
            <CardTitle className="text-3xl">{urgentCount}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Berdasarkan Peran Pelapor</CardTitle>
            <CardDescription>
              Distribusi laporan dari siswa, guru, dan staf.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Peran Pelapor</TableHead>
                    <TableHead>Jumlah</TableHead>
                    <TableHead className="text-right">Persentase</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {["Siswa", "Guru", "Staf / Karyawan"].map((role) => {
                    const count = reports.filter((r) => r.peran === role).length;
                    const pct = totalCount
                      ? Math.round((count / totalCount) * 100)
                      : 0;
                    return (
                      <TableRow key={role}>
                        <TableCell className="font-medium">{role}</TableCell>
                        <TableCell>{count}</TableCell>
                        <TableCell className="text-right">{pct}%</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Berdasarkan Kategori</CardTitle>
            <CardDescription>
              Jumlah laporan masuk per kategori pelanggaran.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kategori</TableHead>
                    <TableHead className="text-right">Jumlah</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((cat) => (
                    <TableRow key={cat}>
                      <TableCell className="font-medium">{cat}</TableCell>
                      <TableCell className="text-right">
                        {reports.filter((r) => r.kategori === cat).length}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
