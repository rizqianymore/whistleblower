import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu } from "lucide-react";
import { Button, buttonVariants } from "~/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet";

const NAV_LINKS = [
  { label: "Beranda", to: "/" },
  { label: "Lapor", to: "/lapor" },
  { label: "Publikasi", to: "/publikasi" },
  { label: "Akses Staf", to: "/staff" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-border bg-white/95 backdrop-blur">
      <div className="flex h-full w-full items-center justify-between px-6 sm:px-10 lg:px-16">
        <Link to="/" className="flex items-center">
          <img
            src="/telkomschools-jkt.png"
            alt="Logo SMK Telkom Jakarta"
            className="h-9 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/lapor"
            className={buttonVariants({
              className: "ml-2 h-10 px-5 text-sm font-medium",
            })}
          >
            Kirim Laporan
          </Link>
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10"
                  aria-label="Buka menu navigasi"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              }
            />
            <SheetContent side="right" className="w-72 p-6">
              <SheetHeader className="text-left">
                <SheetTitle className="flex items-center">
                  <img
                    src="/telkomschools-jkt.png"
                    alt="Logo SMK Telkom Jakarta"
                    className="h-8 w-auto object-contain"
                  />
                </SheetTitle>
                <SheetDescription>
                  Menu navigasi saluran pelaporan anonim.
                </SheetDescription>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => {
                  const active = pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  to="/lapor"
                  onClick={() => setOpen(false)}
                  className={buttonVariants({
                    className: "mt-4 h-10 w-full px-5 text-sm font-medium",
                  })}
                >
                  Kirim Laporan
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
