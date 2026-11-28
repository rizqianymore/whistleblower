import { useState } from "react";
import { CheckCircle2, Eye, Search } from "lucide-react";
import type { ReportStatus, StaffReport, StaffTab } from "../staff-data";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  filterReportsByQuery,
  sortReports,
  StaffSearchToolbar,
  type SortKey,
} from "./staff-toolbar";

interface StaffReportsProps {
  activeTab: StaffTab;
  reports: StaffReport[];
  filteredReports: StaffReport[];
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  sortBy: SortKey;
  setSortBy: (v: SortKey) => void;
  publishedIds: Record<string, boolean>;
  setPublishedIds: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  onStatusChange: (id: string, status: ReportStatus) => void;
  onAssign: (id: string, petugas: string) => void;
  onVerifyEvidence: (id: string) => void;
}

export function StaffReports(props: StaffReportsProps) {
  const {
    activeTab,
    reports,
    filteredReports,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    publishedIds,
    setPublishedIds,
    onStatusChange,
    onAssign,
    onVerifyEvidence,
  } = props;

  const [selectedReport, setSelectedReport] = useState<StaffReport | null>(
    null
  );

  let content: React.ReactNode = null;

  if (activeTab === "laporan") {
    const sortedReports = sortReports(filteredReports, sortBy);
    content = (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Laporan Masuk
          </h1>
          <p className="text-sm text-muted-foreground">
            Kelola, cari, dan perbarui status seluruh laporan warga sekolah.
          </p>
        </div>

        <Card>
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg">Daftar Tiket</CardTitle>
              <CardDescription>
                Menampilkan {sortedReports.length} dari {reports.length} laporan.
              </CardDescription>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari kode atau judul..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select
                value={statusFilter}
                onValueChange={(val) => {
                  if (val) setStatusFilter(val);
                }}
              >
                <SelectTrigger className="w-full sm:w-52">
                  <SelectValue placeholder="Filter status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Semua">Semua Status</SelectItem>
                  <SelectItem value="Diterima">Diterima</SelectItem>
                  <SelectItem value="Dalam Peninjauan">
                    Dalam Peninjauan
                  </SelectItem>
                  <SelectItem value="Selesai Ditindaklanjuti">
                    Selesai Ditindaklanjuti
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode Tiket</TableHead>
                    <TableHead>Pelapor</TableHead>
                    <TableHead>Peran</TableHead>
                    <TableHead>Judul Laporan</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Lokasi</TableHead>
                    <TableHead>Urgensi</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ubah Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedReports.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono text-xs font-semibold">
                        {item.id}
                      </TableCell>
                      <TableCell className="font-medium">
                        {item.pelapor}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.peran}
                      </TableCell>
                      <TableCell className="font-medium">
                        {item.judul}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.kategori}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.lokasi}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            item.urgensi === "Tinggi" ? "default" : "secondary"
                          }
                        >
                          {item.urgensi}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedReport(item)}
                            className="h-9 gap-1.5 px-3 text-xs font-medium"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Detail
                          </Button>
                          <Select
                            value={item.status}
                            onValueChange={(val) => {
                              if (val) {
                                onStatusChange(item.id, val as ReportStatus);
                              }
                            }}
                          >
                            <SelectTrigger className="w-44">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Diterima">Diterima</SelectItem>
                              <SelectItem value="Dalam Peninjauan">
                                Dalam Peninjauan
                              </SelectItem>
                              <SelectItem value="Selesai Ditindaklanjuti">
                                Selesai Ditindaklanjuti
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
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
  } else if (activeTab === "mendesak") {
    const urgentReports = filterReportsByQuery(
      reports.filter((r) => r.urgensi === "Tinggi"),
      searchQuery,
      sortBy
    );
    content = (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Laporan Mendesak
          </h1>
          <p className="text-sm text-muted-foreground">
            Antrean prioritas tinggi yang memerlukan penanganan segera.
          </p>
        </div>
        <Card>
          <StaffSearchToolbar
            title="Daftar Laporan Mendesak"
            count={urgentReports.length}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode Tiket</TableHead>
                    <TableHead>Pelapor</TableHead>
                    <TableHead>Peran</TableHead>
                    <TableHead>Judul Laporan</TableHead>
                    <TableHead>Lokasi</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {urgentReports.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono text-xs font-semibold text-primary">
                        {item.id}
                      </TableCell>
                      <TableCell className="font-medium">
                        {item.pelapor}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.peran}
                      </TableCell>
                      <TableCell className="font-medium">{item.judul}</TableCell>
                      <TableCell>{item.lokasi}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.tanggal}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.status}</Badge>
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
  } else if (activeTab === "arsip") {
    const archived = filterReportsByQuery(
      reports.filter((r) => r.status === "Selesai Ditindaklanjuti"),
      searchQuery,
      sortBy
    );
    content = (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Riwayat &amp; Arsip
          </h1>
          <p className="text-sm text-muted-foreground">
            Daftar kasus yang telah selesai ditindaklanjuti dan diarsipkan.
          </p>
        </div>
        <Card>
          <StaffSearchToolbar
            title="Daftar Arsip"
            count={archived.length}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode Tiket</TableHead>
                    <TableHead>Judul Laporan</TableHead>
                    <TableHead>Petugas</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {archived.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono text-xs font-semibold">
                        {item.id}
                      </TableCell>
                      <TableCell className="font-medium">{item.judul}</TableCell>
                      <TableCell>{item.petugas}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.tanggal}
                      </TableCell>
                      <TableCell>
                        <Badge>Selesai</Badge>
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
  } else if (activeTab === "penugasan") {
    const list = filterReportsByQuery(reports, searchQuery, sortBy);
    content = (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Penugasan Tim
          </h1>
          <p className="text-sm text-muted-foreground">
            Distribusikan laporan ke unit penanggung jawab terkait.
          </p>
        </div>
        <Card>
          <StaffSearchToolbar
            title="Daftar Penugasan"
            count={list.length}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode Tiket</TableHead>
                    <TableHead>Judul Laporan</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Lokasi</TableHead>
                    <TableHead className="text-right">Unit Tugas</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {list.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono text-xs font-semibold">
                        {item.id}
                      </TableCell>
                      <TableCell className="font-medium">{item.judul}</TableCell>
                      <TableCell>{item.kategori}</TableCell>
                      <TableCell>{item.lokasi}</TableCell>
                      <TableCell className="text-right">
                        <Select
                          value={item.petugas}
                          onValueChange={(val) => {
                            if (val) onAssign(item.id, val);
                          }}
                        >
                          <SelectTrigger className="ml-auto w-48">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Belum Ditugaskan">
                              Belum Ditugaskan
                            </SelectItem>
                            <SelectItem value="Tim BK">Tim BK</SelectItem>
                            <SelectItem value="Tim Sarpras">
                              Tim Sarpras
                            </SelectItem>
                            <SelectItem value="Tim Kesiswaan">
                              Tim Kesiswaan
                            </SelectItem>
                          </SelectContent>
                        </Select>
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
  } else if (activeTab === "catatan") {
    const list = filterReportsByQuery(reports, searchQuery, sortBy);
    content = (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Catatan Investigasi
          </h1>
          <p className="text-sm text-muted-foreground">
            Dokumentasi perkembangan penanganan internal per tiket.
          </p>
        </div>
        <Card>
          <StaffSearchToolbar
            title="Daftar Catatan"
            count={list.length}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode Tiket</TableHead>
                    <TableHead>Judul Laporan</TableHead>
                    <TableHead>Petugas</TableHead>
                    <TableHead>Catatan Penanganan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {list.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono text-xs font-semibold text-primary">
                        {item.id}
                      </TableCell>
                      <TableCell className="font-medium">{item.judul}</TableCell>
                      <TableCell>{item.petugas}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.catatan}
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
  } else if (activeTab === "bukti") {
    const list = filterReportsByQuery(reports, searchQuery, sortBy);
    content = (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Verifikasi Bukti
          </h1>
          <p className="text-sm text-muted-foreground">
            Periksa dan tandai keabsahan bukti pendukung laporan.
          </p>
        </div>
        <Card>
          <StaffSearchToolbar
            title="Daftar Bukti Laporan"
            count={list.length}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode Tiket</TableHead>
                    <TableHead>Judul Laporan</TableHead>
                    <TableHead>Pelapor</TableHead>
                    <TableHead>Peran</TableHead>
                    <TableHead className="text-right">Status Bukti</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {list.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono text-xs font-semibold">
                        {item.id}
                      </TableCell>
                      <TableCell className="font-medium">{item.judul}</TableCell>
                      <TableCell>{item.pelapor}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.peran}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant={item.buktiVerified ? "default" : "outline"}
                          onClick={() => onVerifyEvidence(item.id)}
                          className="h-9 gap-2 px-4 text-xs font-medium"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          {item.buktiVerified ? "Terverifikasi" : "Verifikasi"}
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
  } else if (activeTab === "publikasi") {
    const list = filterReportsByQuery(reports, searchQuery, sortBy);
    content = (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Kelola Publikasi
          </h1>
          <p className="text-sm text-muted-foreground">
            Tentukan laporan yang ditampilkan pada halaman Publikasi terbuka.
          </p>
        </div>
        <Card>
          <StaffSearchToolbar
            title="Daftar Publikasi"
            count={list.length}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode Tiket</TableHead>
                    <TableHead>Judul Laporan</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Publikasi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {list.map((item) => {
                    const isPublished = !!publishedIds[item.id];
                    return (
                      <TableRow key={item.id}>
                        <TableCell className="font-mono text-xs font-semibold">
                          {item.id}
                        </TableCell>
                        <TableCell className="font-medium">
                          {item.judul}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant={isPublished ? "default" : "outline"}
                            onClick={() =>
                              setPublishedIds((prev) => ({
                                ...prev,
                                [item.id]: !prev[item.id],
                              }))
                            }
                            className="h-9 px-4 text-xs font-medium"
                          >
                            {isPublished ? "Dipublikasikan" : "Publikasikan"}
                          </Button>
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
  } else if (activeTab === "pelapor") {
    const list = filterReportsByQuery(reports, searchQuery, sortBy);
    content = (
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Data Pelapor
          </h1>
          <p className="text-sm text-muted-foreground">
            Daftar identitas pelapor (Siswa, Guru, Staf) yang tercatat.
          </p>
        </div>
        <Card>
          <StaffSearchToolbar
            title="Daftar Pelapor"
            count={list.length}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode Tiket</TableHead>
                    <TableHead>Nama Pelapor</TableHead>
                    <TableHead>Peran</TableHead>
                    <TableHead>Unit / Kelas</TableHead>
                    <TableHead>NIS / NIP</TableHead>
                    <TableHead>Kontak</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {list.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono text-xs font-semibold">
                        {item.id}
                      </TableCell>
                      <TableCell className="font-medium">
                        {item.pelapor}
                      </TableCell>
                      <TableCell>{item.peran}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.unitPelapor}
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        {item.nomorInduk}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {item.kontakPelapor}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline">Terverifikasi</Badge>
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

  return (
    <>
      {content}
      <Dialog
        open={!!selectedReport}
        onOpenChange={(open) => {
          if (!open) setSelectedReport(null);
        }}
      >
        <DialogContent className="sm:max-w-lg">
          {selectedReport && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {selectedReport.id}
                  </span>
                  <Badge variant="outline">{selectedReport.status}</Badge>
                </div>
                <DialogTitle className="pt-1 text-lg">
                  {selectedReport.judul}
                </DialogTitle>
                <DialogDescription>
                  {selectedReport.kategori} · {selectedReport.lokasi} ·{" "}
                  {selectedReport.tanggal}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 py-2 text-sm">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Pelapor</span>
                  <span className="font-medium">
                    {selectedReport.pelapor} ({selectedReport.peran} ·{" "}
                    {selectedReport.nomorInduk})
                  </span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Petugas</span>
                  <span className="font-medium">{selectedReport.petugas}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Bukti</span>
                  <Badge
                    variant={
                      selectedReport.buktiVerified ? "default" : "outline"
                    }
                  >
                    {selectedReport.buktiVerified
                      ? "Terverifikasi"
                      : "Belum Diverifikasi"}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">
                    Catatan Penanganan
                  </p>
                  <p className="rounded-md border border-border bg-muted/30 p-3 text-sm">
                    {selectedReport.catatan}
                  </p>
                </div>
              </div>

              <DialogFooter className="gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    onVerifyEvidence(selectedReport.id);
                    setSelectedReport((prev) =>
                      prev
                        ? { ...prev, buktiVerified: !prev.buktiVerified }
                        : null
                    );
                  }}
                  className="h-10 px-4 text-sm font-medium"
                >
                  {selectedReport.buktiVerified
                    ? "Batalkan Verifikasi"
                    : "Verifikasi Bukti"}
                </Button>
                <Button
                  onClick={() => {
                    onStatusChange(
                      selectedReport.id,
                      "Selesai Ditindaklanjuti"
                    );
                    setSelectedReport(null);
                  }}
                  className="h-10 px-4 text-sm font-medium"
                >
                  Tandai Selesai
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
