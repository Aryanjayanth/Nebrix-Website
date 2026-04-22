import { Link, useLocation } from "react-router-dom";
import { Github, Download, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/docs", label: "Docs" },
  { to: "/roadmap", label: "Roadmap" },
];

const externalLinks = [
  { href: "https://github.com/Puppyrjcw/Nebrix", label: "GitHub" },
  { href: "https://discord.com/invite/XTa4GwaJFY", label: "Discord" },
];

export const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 glass">
      <nav className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src="/nebrix-logo.png" 
            alt="Nebrix" 
            className="w-8 h-8 rounded-lg shadow-glow-sm"
          />
          <span className="font-bold text-lg tracking-tight">Nebrix</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary ${
                pathname === l.to ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
          {externalLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button asChild variant="default" size="sm" className="bg-gradient-primary hover:opacity-90 shadow-glow-sm">
            <a href="https://github.com/Puppyrjcw/Nebrix/releases" target="_blank" rel="noreferrer">
              <Download className="w-4 h-4" /> Download
            </a>
          </Button>
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl">
          <div className="container py-4 flex flex-col gap-2">
            {[...links, ...externalLinks.map(e => ({ to: e.href, label: e.label, external: true }))].map((l: any) => (
              l.external ? (
                <a key={l.to} href={l.to} target="_blank" rel="noreferrer" className="py-2 text-muted-foreground">{l.label}</a>
              ) : (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-2">{l.label}</Link>
              )
            ))}
            <Button asChild className="bg-gradient-primary mt-2">
              <a href="https://github.com/Puppyrjcw/Nebrix/releases" target="_blank" rel="noreferrer">
                <Download className="w-4 h-4" /> Download
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
