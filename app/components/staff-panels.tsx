import { useState } from "react";
import {
  INITIAL_CALLS,
  type HotlineCall,
  type ReportStatus,
  type StaffReport,
  type StaffTab,
} from "./staff-data";
import { StaffHotline } from "./staff/staff-hotline";
import { StaffAnalytics, StaffOverview } from "./staff/staff-overview";
import { StaffReports } from "./staff/staff-reports";
import { StaffSettings } from "./staff/staff-settings";
import type { SortKey } from "./staff/staff-toolbar";

interface StaffPanelsProps {
  activeTab: StaffTab;
  staffEmail: string;
  reports: StaffReport[];
  filteredReports: StaffReport[];
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  publishedIds: Record<string, boolean>;
  setPublishedIds: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  categories: string[];
  setCategories: React.Dispatch<React.SetStateAction<string[]>>;
  newCategory: string;
  setNewCategory: (v: string) => void;
  locations: string[];
  setLocations: React.Dispatch<React.SetStateAction<string[]>>;
  newLocation: string;
  setNewLocation: (v: string) => void;
  autoNotify: boolean;
  setAutoNotify: React.Dispatch<React.SetStateAction<boolean>>;
  anonymousMode: boolean;
  setAnonymousMode: React.Dispatch<React.SetStateAction<boolean>>;
  logs: string[];
  onStatusChange: (id: string, status: ReportStatus) => void;
  onAssign: (id: string, petugas: string) => void;
  onVerifyEvidence: (id: string) => void;
  onLogout: () => void;
}

export function StaffPanels(props: StaffPanelsProps) {
  const { activeTab } = props;
  const [sortBy, setSortBy] = useState<SortKey>("id");
  const [calls, setCalls] = useState<HotlineCall[]>(INITIAL_CALLS);
  const [sipWssUrl, setSipWssUrl] = useState("wss://192.168.1.100:8089/ws");
  const [sipExt, setSipExt] = useState("110");

  if (activeTab === "ringkasan") {
    return <StaffOverview reports={props.reports} logs={props.logs} />;
  }

  if (activeTab === "analitik") {
    return (
      <StaffAnalytics reports={props.reports} categories={props.categories} />
    );
  }

  if (activeTab === "hotline") {
    return (
      <StaffHotline
        calls={calls}
        setCalls={setCalls}
        searchQuery={props.searchQuery}
        setSearchQuery={props.setSearchQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
    );
  }

  if (
    activeTab === "kategori" ||
    activeTab === "lokasi" ||
    activeTab === "tim" ||
    activeTab === "log" ||
    activeTab === "pengaturan" ||
    activeTab === "akun"
  ) {
    return (
      <StaffSettings
        activeTab={activeTab}
        staffEmail={props.staffEmail}
        categories={props.categories}
        setCategories={props.setCategories}
        newCategory={props.newCategory}
        setNewCategory={props.setNewCategory}
        locations={props.locations}
        setLocations={props.setLocations}
        newLocation={props.newLocation}
        setNewLocation={props.setNewLocation}
        logs={props.logs}
        autoNotify={props.autoNotify}
        setAutoNotify={props.setAutoNotify}
        anonymousMode={props.anonymousMode}
        setAnonymousMode={props.setAnonymousMode}
        sipWssUrl={sipWssUrl}
        setSipWssUrl={setSipWssUrl}
        sipExt={sipExt}
        setSipExt={setSipExt}
        onLogout={props.onLogout}
      />
    );
  }

  return (
    <StaffReports
      activeTab={activeTab}
      reports={props.reports}
      filteredReports={props.filteredReports}
      searchQuery={props.searchQuery}
      setSearchQuery={props.setSearchQuery}
      statusFilter={props.statusFilter}
      setStatusFilter={props.setStatusFilter}
      sortBy={sortBy}
      setSortBy={setSortBy}
      publishedIds={props.publishedIds}
      setPublishedIds={props.setPublishedIds}
      onStatusChange={props.onStatusChange}
      onAssign={props.onAssign}
      onVerifyEvidence={props.onVerifyEvidence}
    />
  );
}
