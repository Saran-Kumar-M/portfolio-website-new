import { useState, useEffect } from "react";
import { useTheme } from "@/hooks/use-theme";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Menu, X } from "lucide-react";

const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const isDark = theme === "dark";

  // Header styling + active section tracking
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      const probe = window.scrollY + window.innerHeight / 3;
      let current: string | null = null;
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMobileMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  const handleNavClick = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const themeButton = (iconSize: string) => (
    <Button
      variant="ghost"
      size="icon"
      onClick={(e) => toggleTheme(e)}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded-full"
    >
      {isDark ? <Sun className={iconSize} /> : <Moon className={iconSize} />}
    </Button>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? "bg-background/80 backdrop-blur-md shadow-md py-3" : "py-5"
      }`}
    >
      {/* Desktop Navigation */}
      <nav className="hidden md:flex justify-between items-center max-w-7xl mx-auto px-6 lg:px-8" aria-label="Main">
        <button onClick={scrollToTop} className="text-2xl md:text-3xl font-semibold" aria-label="Back to top">
          Tony Saran
        </button>
        <div className="flex items-center gap-8">
          <ul className="flex gap-8 text-lg">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <button
                  onClick={() => handleNavClick(id)}
                  className={`nav-link ${activeSection === id ? "nav-link-active" : ""}`}
                  aria-current={activeSection === id ? "true" : undefined}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
          {themeButton("h-5 w-5")}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="flex md:hidden justify-between items-center px-4" aria-label="Main mobile">
        <button onClick={scrollToTop} className="text-2xl font-semibold" aria-label="Back to top">
          Tony Saran
        </button>
        <div className="flex items-center gap-4">
          {themeButton("h-4 w-4")}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1 rounded-md"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden absolute top-full left-0 right-0 bg-background shadow-lg border-t border-border z-50"
        >
          <ul className="flex flex-col py-2">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <button
                  onClick={() => handleNavClick(id)}
                  className={`block w-full text-left px-6 py-3 hover:bg-muted transition-colors ${
                    activeSection === id ? "text-primary font-semibold" : ""
                  }`}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
