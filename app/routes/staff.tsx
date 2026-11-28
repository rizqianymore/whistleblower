import { useState } from "react";
import { Link, useParams } from "react-router";
import {
  AlertTriangle,
  Archive,
  BarChart3,
  ClipboardList,
  FileCheck2,
  FileText,
  FolderKanban,
  Globe,
  History,
  LayoutDashboard,
  LogOut,
  MapPin,
  PhoneCall,
  Settings,
  Shield,
  UserCheck,
  Users,
  UserSquare2,
} from "lucide-react";
import type { Route } from "./+types/staff";
import { Footer } from "~/components/footer";
import { Navbar } from "~/components/navbar";
import {
  INITIAL_CATEGORIES,
  INITIAL_LOCATIONS,
  INITIAL_REPORTS,
  type ReportStatus,
  type StaffReport,
  type StaffTab,
} from "~/components/staff-data";
import { StaffPanels } from "~/components/staff-panels";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "~/components/ui/sidebar";
import { TooltipProvider } from "~/components/ui/tooltip";

export function meta({}: Route.MetaArgs) {
  const title = "Portal Staf - SMK Telkom Jakarta";
  const description =
    "Portal internal tim pengawas SMK Telkom Jakarta untuk meninjau dan menindaklanjuti laporan masuk.";
  const url = "https://whistleblower.rakarizqi-cv.workers.dev/staff";
  const image = "https://whistleblower.rakarizqi-cv.workers.dev/telkomschools-jkt.png";

  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "noindex, nofollow" },
    { property: "og:site_name", content: "SMK Telkom Jakarta" },
    { property: "og:locale", content: "id_ID" },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: "Portal Staf SMK Telkom Jakarta" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

const VALID_TABS: StaffTab[] = [
  "ringkasan",
  "laporan",
  "hotline",
  "mendesak",
  "arsip",
  "penugasan",
  "catatan",
  "bukti",
  "analitik",
  "publikasi",
  "kategori",
  "lokasi",
  "pelapor",
  "tim",
  "log",
  "pengaturan",
  "akun",
];

export default function Staff() {
  const { section } = useParams();
  const activeTab: StaffTab = VALID_TABS.includes(section as StaffTab)
    ? (section as StaffTab)
    : "ringkasan";

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [staffEmail, setStaffEmail] = useState("");
  const [password, setPassword] = useState("");

  const [reports, setReports] = useState<StaffReport[]>(INITIAL_REPORTS);
  const [publishedIds, setPublishedIds] = useState<Record<string, boolean>>({
    "WB-2026-01": true,
  });
  const [categories, setCategories] = useState<string[]>(INITIAL_CATEGORIES);
  const [newCategory, setNewCategory] = useState("");
  const [locations, setLocations] = useState<string[]>(INITIAL_LOCATIONS);
  const [newLocation, setNewLocation] = useState("");
  const [autoNotify, setAutoNotify] = useState(true);
  const [anonymousMode, setAnonymousMode] = useState(true);
  const [logs, setLogs] = useState<string[]>([
    "26 Nov 2026 — WB-2026-03 diterima dari Staf / Karyawan",
    "24 Nov 2026 — WB-2026-02 ditugaskan ke Tim BK",
    "18 Nov 2026 — WB-2026-01 selesai ditindaklanjuti & dipublikasikan",
  ]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("Semua");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!staffEmail.trim() || !password.trim()) return;
    setIsAuthenticated(true);
  }

  function handleLogout() {
    setIsAuthenticated(false);
    setPassword("");
  }

  function addLog(entry: string) {
    setLogs((prev) => [`Baru saja — ${entry}`, ...prev]);
  }

  function handleStatusChange(id: string, newStatus: ReportStatus) {
    setReports((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
    addLog(`Status ${id} diubah menjadi "${newStatus}"`);
  }

  function handleAssign(id: string, petugas: string) {
    setReports((prev) =>
      prev.map((item) => (item.id === id ? { ...item, petugas } : item))
    );
    addLog(`${id} ditugaskan ke ${petugas}`);
  }

  function handleVerifyEvidence(id: string) {
    setReports((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, buktiVerified: !item.buktiVerified } : item
      )
    );
    addLog(`Status verifikasi bukti ${id} diperbarui`);
  }

  const filteredReports = reports.filter((item) => {
    const matchesStatus =
      statusFilter === "Semua" || item.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.id.toLowerCase().includes(q) ||
      item.judul.toLowerCase().includes(q) ||
      item.pelapor.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  if (!isAuthenticated) {
    return (
      <main className="flex min-h-dvh w-full items-center justify-center bg-white px-4 py-12">
        <Card className="w-full max-w-sm">
          <CardHeader className="space-y-3">
            <img
              src="/telkomschools-jkt.png"
              alt="Logo SMK Telkom Jakarta"
              className="h-8 w-auto self-start object-contain"
            />
            <div className="space-y-1">
              <CardTitle className="text-xl font-semibold">
                Masuk Portal Staf
              </CardTitle>
              <CardDescription>
                Masukkan email dan kata sandi staf Anda.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  className="block text-sm font-medium"
                  htmlFor="staff-email"
                >
                  Email <span className="text-primary">*</span>
                </label>
                <Input
                  id="staff-email"
                  type="email"
                  required
                  placeholder="nama@smktelkom-jkt.sch.id"
                  value={staffEmail}
                  onChange={(e) => setStaffEmail(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  className="block text-sm font-medium"
                  htmlFor="staff-password"
                >
                  Kata Sandi <span className="text-primary">*</span>
                </label>
                <Input
                  id="staff-password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button
                type="submit"
                className="h-10 w-full px-5 text-sm font-medium"
              >
                Masuk
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    );
  }

  const navGroups: {
    label: string;
    items: { id: StaffTab; label: string; icon: React.ReactNode }[];
  }[] = [
    {
      label: "Laporan & Kasus",
      items: [
        { id: "ringkasan", label: "Ringkasan Eksekutif", icon: <LayoutDashboard className="h-4 w-4" /> },
        { id: "laporan", label: "Laporan Masuk", icon: <FileText className="h-4 w-4" /> },
        { id: "hotline", label: "Hotline 110 (VoIP)", icon: <PhoneCall className="h-4 w-4" /> },
        { id: "mendesak", label: "Laporan Mendesak", icon: <AlertTriangle className="h-4 w-4" /> },
        { id: "arsip", label: "Riwayat & Arsip", icon: <Archive className="h-4 w-4" /> },
      ],
    },
    {
      label: "Investigasi",
      items: [
        { id: "penugasan", label: "Penugasan Tim", icon: <UserSquare2 className="h-4 w-4" /> },
        { id: "catatan", label: "Catatan Investigasi", icon: <ClipboardList className="h-4 w-4" /> },
        { id: "bukti", label: "Verifikasi Bukti", icon: <FileCheck2 className="h-4 w-4" /> },
        { id: "analitik", label: "Statistik & Analitik", icon: <BarChart3 className="h-4 w-4" /> },
      ],
    },
    {
      label: "Konten & Data",
      items: [
        { id: "publikasi", label: "Kelola Publikasi", icon: <Globe className="h-4 w-4" /> },
        { id: "kategori", label: "Kategori Pelanggaran", icon: <FolderKanban className="h-4 w-4" /> },
        { id: "lokasi", label: "Unit & Lokasi Sekolah", icon: <MapPin className="h-4 w-4" /> },
        { id: "pelapor", label: "Data Pelapor", icon: <Users className="h-4 w-4" /> },
      ],
    },
    {
      label: "Keamanan & Sistem",
      items: [
        { id: "tim", label: "Manajemen Tim Staf", icon: <UserCheck className="h-4 w-4" /> },
        { id: "log", label: "Log Aktivitas", icon: <History className="h-4 w-4" /> },
        { id: "pengaturan", label: "Pengaturan Sistem", icon: <Settings className="h-4 w-4" /> },
        { id: "akun", label: "Akun & Akses", icon: <Shield className="h-4 w-4" /> },
      ],
    },
  ];

  return (
    <TooltipProvider>
      <SidebarProvider>
        <Sidebar variant="inset">
          <SidebarHeader className="border-b border-border px-4 py-4">
            <img
              src="/telkomschools-jkt.png"
              alt="Logo SMK Telkom Jakarta"
              className="h-8 w-auto self-start object-contain"
            />
          </SidebarHeader>

          <SidebarContent className="px-2 py-2">
            {navGroups.map((group) => (
              <SidebarGroup key={group.label}>
                <SidebarGroupLabel className="px-2 text-xs font-medium text-muted-foreground">
                  {group.label}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu className="gap-0.5">
                    {group.items.map((item) => (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          isActive={activeTab === item.id}
                          render={
                            <Link
                              to={
                                item.id === "ringkasan"
                                  ? "/staff"
                                  : `/staff/${item.id}`
                              }
                            />
                          }
                          className="h-9 px-3"
                        >
                          {item.icon}
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>

          <SidebarFooter className="gap-3 border-t border-border p-4">
            <p className="truncate px-1 text-sm font-medium text-foreground">
              {staffEmail}
            </p>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={handleLogout}
                  className="h-9 px-3 text-muted-foreground hover:text-primary"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Keluar</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <main className="min-w-0 flex-1 space-y-8 px-6 py-8 sm:px-10">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <span className="text-sm text-muted-foreground">
                Panel Kontrol Tim Pengawas
              </span>
            </div>

            <StaffPanels
              activeTab={activeTab}
              staffEmail={staffEmail}
              reports={reports}
              filteredReports={filteredReports}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              publishedIds={publishedIds}
              setPublishedIds={setPublishedIds}
              categories={categories}
              setCategories={setCategories}
              newCategory={newCategory}
              setNewCategory={setNewCategory}
              locations={locations}
              setLocations={setLocations}
              newLocation={newLocation}
              setNewLocation={setNewLocation}
              autoNotify={autoNotify}
              setAutoNotify={setAutoNotify}
              anonymousMode={anonymousMode}
              setAnonymousMode={setAnonymousMode}
              logs={logs}
              onStatusChange={handleStatusChange}
              onAssign={handleAssign}
              onVerifyEvidence={handleVerifyEvidence}
              onLogout={handleLogout}
            />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
