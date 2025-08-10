import { useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { preBuiltProjects, projectIdeas } from "@/data/projects-data";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'beginner' | 'intermediate' | 'advanced' | 'prebuilt'>('all');

  const categories = [
    { id: 'all', label: 'All Projects (100)', count: 100 },
    { id: 'beginner', label: 'Beginner (1-30)', count: 30 },
    { id: 'intermediate', label: 'Intermediate (31-70)', count: 40 },
    { id: 'advanced', label: 'Advanced (71-100)', count: 30 },
    { id: 'prebuilt', label: 'Pre-built (25)', count: 25 }
  ];

  const scrollToCompiler = () => {
    const element = document.getElementById('compiler');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredProjectIdeas = selectedCategory === 'all' 
    ? projectIdeas 
    : selectedCategory === 'prebuilt' 
    ? [] 
    : projectIdeas.filter(project => project.difficulty.toLowerCase() === selectedCategory);

  const showPrebuilt = selectedCategory === 'all' || selectedCategory === 'prebuilt';
  const showProjectIdeas = selectedCategory !== 'prebuilt';

  return (
    <section id="projects" className="py-20 bg-slate-100 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">100 JavaScript Projects</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Learn by building! From simple calculators to complex web apps, practice with real projects.
          </p>
        </div>

        {/* Project Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category.id 
                  ? category.id === 'prebuilt' 
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                    : 'bg-brand-500 text-white hover:bg-brand-600'
                  : 'bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600'
              }`}
              onClick={() => setSelectedCategory(category.id as any)}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Featured Pre-built Projects */}
        {showPrebuilt && (
          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-8 text-center">✨ Pre-built Interactive Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {preBuiltProjects.map((project, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 group bg-white dark:bg-slate-900">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${project.bgColor}`}>
                      <i className={`${project.icon} ${project.iconColor}`}></i>
                    </div>
                    <Badge className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300">
                      Interactive
                    </Badge>
                  </div>
                  <h4 className="text-lg font-semibold mb-2">{project.title}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      className="flex-1 bg-brand-500 text-white hover:bg-brand-600 transition-colors"
                      onClick={scrollToCompiler}
                    >
                      <i className="fas fa-play mr-2"></i>Preview
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      onClick={scrollToCompiler}
                    >
                      <i className="fas fa-code mr-2"></i>Code
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
            
            <div className="text-center mt-8">
              <Link href="/projects">
                <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors">
                  View All 25 Pre-built Projects
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* All Project Ideas Grid */}
        {showProjectIdeas && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjectIdeas.map((project, index) => (
              <Card key={index} className="p-6 bg-white dark:bg-slate-900">
                <div className="flex items-center justify-between mb-3">
                  <Badge 
                    className={`${
                      project.difficulty === 'Beginner' 
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                        : project.difficulty === 'Intermediate'
                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                        : 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                    }`}
                  >
                    {project.difficulty}
                  </Badge>
                  <span className="text-slate-500 text-sm">#{project.id}</span>
                </div>
                <h4 className="font-semibold mb-2">{project.title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  {project.description}
                </p>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  Features: {project.features}
                </div>
                <Button
                  variant="ghost"
                  className="text-brand-600 dark:text-brand-400 text-sm font-medium hover:underline p-0 h-auto"
                  onClick={scrollToCompiler}
                >
                  View Details <i className="fas fa-arrow-right ml-1"></i>
                </Button>
              </Card>
            ))}
          </div>
        )}

        {showProjectIdeas && (
          <div className="text-center mt-12">
            <Link href="/projects">
              <Button size="lg" className="bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors">
                Browse All 100 Projects
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
