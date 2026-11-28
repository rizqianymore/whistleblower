import { Search } from "lucide-react";
import type { StaffReport } from "../staff-data";
import { CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export type SortKey = "id" | "judul" | "urgensi" | "status";

const URGENCY_ORDER = { Tinggi: 0, Sedang: 1, Rendah: 2 };

export function sortReports(list: StaffReport[], sortBy: SortKey) {
  return [...list].sort((a, b) => {
    if (sortBy === "judul") return a.judul.localeCompare(b.judul);
    if (sortBy === "urgensi")
      return URGENCY_ORDER[a.urgensi] - URGENCY_ORDER[b.urgensi];
    if (sortBy === "status") return a.status.localeCompare(b.status);
    return b.id.localeCompare(a.id);
  });
}

export function filterReportsByQuery(
  list: StaffReport[],
  searchQuery: string,
  sortBy: SortKey
) {
  const q = searchQuery.trim().toLowerCase();
  const filtered = !q
    ? list
    : list.filter(
        (item) =>
          item.id.toLowerCase().includes(q) ||
          item.judul.toLowerCase().includes(q) ||
          item.pelapor.toLowerCase().includes(q) ||
          item.lokasi.toLowerCase().includes(q)
      );
  return sortReports(filtered, sortBy);
}

interface StaffSearchToolbarProps {
  title: string;
  count: number;
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  sortBy: SortKey;
  setSortBy: (v: SortKey) => void;
}

export function StaffSearchToolbar({
  title,
  count,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
}: StaffSearchToolbarProps) {
  return (
    <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>Menampilkan {count} data.</CardDescription>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-60">
          <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari kode, judul, atau pelapor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={sortBy}
          onValueChange={(val) => {
            if (val) setSortBy(val as SortKey);
          }}
        >
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="Urutkan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="id">Urutkan: Terbaru</SelectItem>
            <SelectItem value="judul">Urutkan: Judul (A-Z)</SelectItem>
            <SelectItem value="urgensi">Urutkan: Urgensi</SelectItem>
            <SelectItem value="status">Urutkan: Status</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </CardHeader>
  );
}
