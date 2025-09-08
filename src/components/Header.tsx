import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="flex items-center justify-between p-6 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="brand-logo">
          GL
        </div>
        <div>
          <div className="font-bold text-foreground">GraceLens</div>
          <div className="text-xs text-muted-foreground">Wedding & Portraits</div>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-6">
        <button
          onClick={() => scrollToSection('portfolio')}
          className="text-muted-foreground hover:text-foreground font-semibold transition-colors"
        >
          Portfolio
        </button>
        <button
          onClick={() => scrollToSection('about')}
          className="text-muted-foreground hover:text-foreground font-semibold transition-colors"
        >
          About
        </button>
        <button
          onClick={() => scrollToSection('contact')}
          className="text-muted-foreground hover:text-foreground font-semibold transition-colors"
        >
          Contact
        </button>
      </nav>

      <button
        className="md:hidden text-muted-foreground hover:text-foreground"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        ☰
      </button>

      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-card border-b border-border p-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-muted-foreground hover:text-foreground font-semibold transition-colors text-left"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-muted-foreground hover:text-foreground font-semibold transition-colors text-left"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-muted-foreground hover:text-foreground font-semibold transition-colors text-left"
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;