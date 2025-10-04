'use client';
import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="border-2 border-foreground px-2 py-1">
              <span className="font-bold text-lg sm:text-xl">JRB</span>
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-xs sm:text-sm font-semibold">JYOTI RANJAN</span>
              <span className="text-xs sm:text-sm font-semibold">BISWAL</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <button onClick={() => scrollToSection('home')} className="text-foreground hover:text-muted-foreground transition-colors text-sm">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Services
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Contact
            </button>
            <ThemeToggle />
            <button className="bg-foreground text-background px-6 py-2 rounded-full hover:bg-foreground/90 transition-all hover:scale-105 font-medium text-sm">
              Light Up the Talk
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-6 space-y-4 animate-fade-in">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left text-foreground hover:text-muted-foreground transition-colors py-2">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left text-muted-foreground hover:text-foreground transition-colors py-2">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left text-muted-foreground hover:text-foreground transition-colors py-2">
              Services
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="block w-full text-left text-muted-foreground hover:text-foreground transition-colors py-2">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-muted-foreground hover:text-foreground transition-colors py-2">
              Contact
            </button>
            <div className="flex items-center gap-4 pt-2">
              <ThemeToggle />
              <button className="flex-1 bg-foreground text-background px-6 py-2 rounded-full hover:bg-foreground/90 transition-colors font-medium">
                Light Up the Talk
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
