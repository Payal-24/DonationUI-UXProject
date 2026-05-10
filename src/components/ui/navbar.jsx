"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Menu, X, Heart, Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Programs", href: "/programs" },
    { name: "Impact", href: "/about" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        isScrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Heart className="h-5 w-5 text-white fill-white" />
          </div>
          <span
            className={cn(
              "text-2xl font-extrabold tracking-tight transition-colors",
              !isScrolled && pathname === '/' ? "text-white" : "text-foreground"
            )}
          >
            Impact<span className="text-primary">.</span>
          </span>
        </Link>

        {/* Theme toggle */}
        <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-foreground">
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-bold transition-all hover:-translate-y-0.5",
                pathname === link.href
                  ? "text-primary"
                  : (!isScrolled && pathname === '/' ? "text-white/90 hover:text-white" : "text-foreground/80 hover:text-foreground")
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/donate">
            <Button className="rounded-full px-8 h-12 shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all bg-gradient-to-r from-primary to-accent border-0">
              Donate Now
            </Button>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background border-b shadow-lg p-4 flex flex-col gap-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "text-sm font-medium p-2 rounded-md transition-colors hover:bg-muted",
                pathname === link.href ? "text-primary bg-primary/10" : "text-foreground"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/donate" onClick={() => setMobileMenuOpen(false)}>
            <Button className="w-full rounded-full">Donate Now</Button>
          </Link>
        </div>
      )}
    </header>
  );
}
