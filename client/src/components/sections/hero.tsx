import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-brand-50 to-violet-50 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 brand-gradient-text">
          Your JavaScript Journey Starts Here
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
          Master JavaScript from beginner to professional with our comprehensive roadmap, 
          100 hands-on projects, and built-in code compiler. No frameworks, just pure JavaScript.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            className="px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors"
            onClick={() => scrollToSection('roadmap')}
          >
            Start Learning
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="px-8 py-4 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold rounded-xl transition-colors"
            onClick={() => scrollToSection('projects')}
          >
            View Projects
          </Button>
        </div>
        
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-brand-600 dark:text-brand-400">55</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Learning Stages</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">100</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Project Ideas</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-violet-600 dark:text-violet-400">50</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Pre-built Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">∞</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Practice Time</div>
          </div>
        </div>
      </div>
    </section>
  );
}
