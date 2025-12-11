import { ReactNode } from "react";
import { Link } from "wouter";
import { Menu, X, Search } from "lucide-react";
import { useState } from "react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col relative bg-white">
      {/* Modern Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border/20 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex justify-between items-center">
          <Link href="/">
            <h1 className="text-3xl font-display font-bold text-foreground hover:text-primary transition-colors cursor-pointer">
              Potion Permit
            </h1>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-12">
            <a href="#overview" className="modern-nav-link">Overview</a>
            <a href="#story" className="modern-nav-link">Story</a>
            <a href="#features" className="modern-nav-link">Features</a>
            <a href="#media" className="modern-nav-link">Screenshots</a>
            <a href="#download" className="modern-btn text-sm py-2 px-6">
              Download
            </a>
          </nav>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex items-center gap-2 bg-muted/50 rounded-xl px-4 py-2 border border-border/20">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent text-sm outline-none w-32 placeholder-muted-foreground"
            />
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border/20 bg-white/95 backdrop-blur-md">
            <div className="container mx-auto px-4 py-4 space-y-3">
              <a href="#overview" className="block py-2 text-foreground/70 hover:text-primary transition-colors font-semibold">Overview</a>
              <a href="#story" className="block py-2 text-foreground/70 hover:text-primary transition-colors font-semibold">Story</a>
              <a href="#features" className="block py-2 text-foreground/70 hover:text-primary transition-colors font-semibold">Features</a>
              <a href="#media" className="block py-2 text-foreground/70 hover:text-primary transition-colors font-semibold">Screenshots</a>
              <a href="#download" className="block modern-btn text-center w-full">Download</a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {/* Modern Footer */}
      <footer className="bg-gradient-to-b from-white to-muted/30 py-16 border-t border-border/20 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-display font-bold text-2xl mb-4 text-foreground">Potion Permit</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">
                An open-ended alchemist crafting simulation RPG.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4 uppercase text-xs tracking-wider">Game</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li className="hover:text-primary cursor-pointer transition-colors">Overview</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Story</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Features</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4 uppercase text-xs tracking-wider">Community</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li className="hover:text-primary cursor-pointer transition-colors">Wiki</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Discord</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Forums</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4 uppercase text-xs tracking-wider">Legal</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li className="hover:text-primary cursor-pointer transition-colors">Privacy</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Terms</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Contact</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-xs text-foreground/50 font-body">
                © 2025 MassHive Media & PQube. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-foreground/50 hover:text-primary transition-colors">
                  <span className="text-xs font-semibold uppercase">Twitter</span>
                </a>
                <a href="#" className="text-foreground/50 hover:text-primary transition-colors">
                  <span className="text-xs font-semibold uppercase">Instagram</span>
                </a>
                <a href="#" className="text-foreground/50 hover:text-primary transition-colors">
                  <span className="text-xs font-semibold uppercase">YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
