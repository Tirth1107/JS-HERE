import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { syntaxCategories, interactiveExample } from "@/data/syntax-data";

export default function SyntaxLibrary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("all");

  const scrollToCompiler = () => {
    const element = document.getElementById('compiler');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="syntax" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">JavaScript Syntax Library</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Comprehensive reference of JavaScript syntax with examples and explanations. Search and filter by topic.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"></i>
              <Input
                type="text"
                placeholder="Search syntax (e.g., array methods, loops, functions...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              />
            </div>
            <Select value={selectedTopic} onValueChange={setSelectedTopic}>
              <SelectTrigger className="w-48 px-4 py-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500">
                <SelectValue placeholder="All Topics" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Topics</SelectItem>
                <SelectItem value="variables">Variables</SelectItem>
                <SelectItem value="functions">Functions</SelectItem>
                <SelectItem value="arrays">Arrays</SelectItem>
                <SelectItem value="objects">Objects</SelectItem>
                <SelectItem value="dom">DOM</SelectItem>
                <SelectItem value="events">Events</SelectItem>
                <SelectItem value="promises">Promises</SelectItem>
                <SelectItem value="async">Async/Await</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Syntax Categories */}
        <div className="grid lg:grid-cols-3 gap-8">
          {syntaxCategories.map((category, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${category.bgColor}`}>
                  <i className={`${category.icon} ${category.iconColor}`}></i>
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              
              <div className="space-y-4">
                {category.examples.map((example, exampleIndex) => (
                  <Card key={exampleIndex} className="border border-slate-200 dark:border-slate-700">
                    <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                      <div className="font-mono text-sm bg-slate-900 text-green-400 p-2 rounded">
                        {example.code.split('\n').map((line, lineIndex) => (
                          <div key={lineIndex} dangerouslySetInnerHTML={{ __html: line }} />
                        ))}
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="text-sm font-medium mb-1">{example.title}</div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        {example.description}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
              
              <Button
                variant="ghost"
                className="mt-4 text-brand-600 dark:text-brand-400 text-sm font-medium hover:underline p-0 h-auto"
              >
                View All {category.title} Syntax <i className="fas fa-arrow-right ml-1"></i>
              </Button>
            </Card>
          ))}
        </div>

        {/* Interactive Syntax Explorer */}
        <Card className="mt-16 p-8">
          <h3 className="text-2xl font-semibold mb-6 text-center">Interactive Syntax Explorer</h3>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">Try This Syntax:</h4>
              <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm mb-4">
                <div className="text-gray-400">{interactiveExample.comment}</div>
                {interactiveExample.code.split('\n').map((line, index) => (
                  <div key={index} dangerouslySetInnerHTML={{ __html: line }} />
                ))}
              </div>
              
              <Button
                className="bg-brand-500 hover:bg-brand-600 text-white font-semibold transition-colors"
                onClick={scrollToCompiler}
              >
                <i className="fas fa-play mr-2"></i>Run in Compiler
              </Button>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Explanation:</h4>
              <div className="space-y-3">
                {interactiveExample.explanations.map((explanation, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-brand-100 dark:bg-brand-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-brand-600 dark:text-brand-400 text-xs font-bold">{index + 1}</span>
                    </div>
                    <div>
                      <div className="font-medium text-sm">{explanation.title}</div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        {explanation.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors">
            Browse Complete Syntax Library
          </Button>
        </div>
      </div>
    </section>
  );
}
