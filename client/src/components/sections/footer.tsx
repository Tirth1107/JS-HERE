export default function Footer() {
  return (
    <footer className="py-16 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 brand-gradient rounded-xl flex items-center justify-center">
                <i className="fas fa-code text-white"></i>
              </div>
              <span className="text-2xl font-bold">JS HERE</span>
            </div>
            <p className="text-slate-300 mb-4 max-w-md">
              Your complete JavaScript learning platform. Master pure JavaScript from beginner to professional with structured lessons and hands-on projects.
            </p>
            <div className="text-sm text-slate-400">
              <p>By UpSocial - Empowering developers worldwide</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Learning</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <a href="#roadmap" className="block hover:text-white transition-colors">JavaScript Roadmap</a>
              <a href="#projects" className="block hover:text-white transition-colors">100 Projects</a>
              <a href="#syntax" className="block hover:text-white transition-colors">Syntax Library</a>
              <a href="#compiler" className="block hover:text-white transition-colors">Code Compiler</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <a href="#" className="block hover:text-white transition-colors">Documentation</a>
              <a href="#" className="block hover:text-white transition-colors">Community</a>
              <a href="#" className="block hover:text-white transition-colors">Blog</a>
              <a href="#" className="block hover:text-white transition-colors">Changelog</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-700 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <div className="text-sm text-slate-400">
            © 2024 JS HERE. Made with ❤️ for the JavaScript community.
          </div>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <button className="text-slate-400 hover:text-white transition-colors">
              <i className="fab fa-github"></i>
            </button>
            <button className="text-slate-400 hover:text-white transition-colors">
              <i className="fab fa-twitter"></i>
            </button>
            <button className="text-slate-400 hover:text-white transition-colors">
              <i className="fab fa-discord"></i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
