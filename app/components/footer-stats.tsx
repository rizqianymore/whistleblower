import { MapPin } from "lucide-react";
import { CONTACT_INFO } from "./footer-data";

export function FooterStats() {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-foreground">Lokasi Sekolah</h3>
      <a
        href="https://maps.google.com/?q=SMK+Telkom+Jakarta"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-start gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span>{CONTACT_INFO.address}</span>
      </a>
    </div>
  );
}
