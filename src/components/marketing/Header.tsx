import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-black tracking-wider text-white">
            REV<span className="text-amber-500">EX</span>
          </span>
        </Link>

        {/* Desktop Navigation Nav */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide uppercase text-zinc-300">
          <Link href="#home" className="hover:text-amber-500 transition-colors">Home</Link>
          <Link href="#about" className="hover:text-amber-500 transition-colors">About</Link>
          <Link href="#services" className="hover:text-amber-500 transition-colors">Services</Link>
          <Link href="#equipment" className="hover:text-amber-500 transition-colors">Equipment</Link>
          <Link href="#path" className="hover:text-amber-500 transition-colors">My Path</Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <Button className="bg-amber-600 hover:bg-amber-500 text-white font-bold tracking-wide uppercase rounded-sm px-6">
            Contact Us
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <button className="block md:hidden text-white hover:text-amber-500 transition-colors">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}