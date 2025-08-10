import { useState } from "react";
import { useTheme } from "@/hooks/use-theme";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 brand-gradient rounded-lg flex items-center justify-center">
                <i className="fas fa-code text-white text-sm"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold">JS HERE</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 -mt-1">By UpSocial</span>
              </div>
            </div>
            <div className="hidden md:flex space-x-6">
              <button
                onClick={() => scrollToSection('roadmap')}
                className="text-sm font-medium hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                Roadmap
              </button>
              <a
                href="/projects"
                className="text-sm font-medium hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                Projects
              </a>
              <button
                onClick={() => scrollToSection('syntax')}
                className="text-sm font-medium hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                Syntax
              </button>
              <button
                onClick={() => scrollToSection('compiler')}
                className="text-sm font-medium hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                Compiler
              </button>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? (
                <i className="fas fa-sun text-yellow-400"></i>
              ) : (
                <i className="fas fa-moon text-slate-600"></i>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <i className="fas fa-bars text-slate-600 dark:text-slate-400"></i>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
          <div className="px-4 py-3 space-y-3">
            <button
              onClick={() => scrollToSection('roadmap')}
              className="block w-full text-left text-sm font-medium hover:text-brand-600 dark:hover:text-brand-400 transition-colors py-2"
            >
              Roadmap
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="block w-full text-left text-sm font-medium hover:text-brand-600 dark:hover:text-brand-400 transition-colors py-2"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('syntax')}
              className="block w-full text-left text-sm font-medium hover:text-brand-600 dark:hover:text-brand-400 transition-colors py-2"
            >
              Syntax
            </button>
            <button
              onClick={() => scrollToSection('compiler')}
              className="block w-full text-left text-sm font-medium hover:text-brand-600 dark:hover:text-brand-400 transition-colors py-2"
            >
              Compiler
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
