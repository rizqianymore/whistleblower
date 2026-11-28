import type { HotlineCall } from "../staff-data";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { StaffSearchToolbar, type SortKey } from "./staff-toolbar";

interface StaffHotlineProps {
  calls: HotlineCall[];
  setCalls: React.Dispatch<React.SetStateAction<HotlineCall[]>>;
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  sortBy: SortKey;
  setSortBy: (v: SortKey) => void;
}

export function StaffHotline({
  calls,
  setCalls,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
}: StaffHotlineProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight">
          Hotline 110 (VoIP Wi-Fi)
        </h1>
        <p className="text-sm text-muted-foreground">
          Kelola panggilan darurat masuk dari MiniSIPServer beserta deteksi
          lokasi otomatis penelepon.
        </p>
      </div>

      <Card>
        <StaffSearchToolbar
          title="Antrean Panggilan Masuk"
          count={calls.length}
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
                  <TableHead>ID Panggilan</TableHead>
                  <TableHead>Ekstensi</TableHead>
                  <TableHead>Lokasi Terdeteksi</TableHead>
                  <TableHead>Koordinat</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {calls.map((call) => (
                  <TableRow key={call.id}>
                    <TableCell className="font-mono text-xs font-semibold text-primary">
                      {call.id}
                    </TableCell>
                    <TableCell className="font-medium">
                      {call.ekstensi}
                    </TableCell>
                    <TableCell>{call.lokasi}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {call.koordinat}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          call.status === "Berdering" ? "default" : "outline"
                        }
                      >
                        {call.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {call.status === "Berdering" ? (
                        <Button
                          size="sm"
                          onClick={() =>
                            setCalls((prev) =>
                              prev.map((c) =>
                                c.id === call.id
                                  ? { ...c, status: "Terjawab" }
                                  : c
                              )
                            )
                          }
                          className="h-9 px-4 text-xs font-medium"
                        >
                          Jawab 110
                        </Button>
                      ) : call.status === "Terjawab" ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setCalls((prev) =>
                              prev.map((c) =>
                                c.id === call.id
                                  ? { ...c, status: "Selesai" }
                                  : c
                              )
                            )
                          }
                          className="h-9 px-4 text-xs font-medium"
                        >
                          Akhiri
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {call.waktu}
                        </span>
                      )}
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
