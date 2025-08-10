import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { roadmapStages } from "@/data/roadmap-data";

export default function Roadmap() {
  const [completedStages, setCompletedStages] = useState<number[]>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
  const [currentStage, setCurrentStage] = useState(16);
  
  const progressPercentage = (completedStages.length / 55) * 100;

  const getStageStatus = (stageId: number) => {
    if (completedStages.includes(stageId)) return 'completed';
    if (stageId === currentStage) return 'current';
    return 'upcoming';
  };

  const scrollToCompiler = () => {
    const element = document.getElementById('compiler');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="roadmap" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">JavaScript Roadmap</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Follow our structured learning path from beginner to advanced JavaScript developer
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
              <span className="text-sm font-medium">Completed</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-brand-500 rounded-full"></div>
              <span className="text-sm font-medium">Current</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-slate-300 dark:bg-slate-600 rounded-full"></div>
              <span className="text-sm font-medium">Upcoming</span>
            </div>
          </div>
          <Progress value={progressPercentage} className="w-full h-2" />
          <div className="text-center mt-2 text-sm text-slate-600 dark:text-slate-400">
            Progress: {completedStages.length}/55 stages completed
          </div>
        </div>

        {/* Roadmap Stages */}
        <div className="grid md:grid-cols-3 gap-8">
          {roadmapStages.map((stage, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 ${
                  stage.level === 'Beginner' 
                    ? 'bg-emerald-100 dark:bg-emerald-900/30' 
                    : stage.level === 'Intermediate'
                    ? 'bg-brand-100 dark:bg-brand-900/30'
                    : 'bg-violet-100 dark:bg-violet-900/30'
                }`}>
                  <i className={`${stage.icon} ${
                    stage.level === 'Beginner' 
                      ? 'text-emerald-600 dark:text-emerald-400' 
                      : stage.level === 'Intermediate'
                      ? 'text-brand-600 dark:text-brand-400'
                      : 'text-violet-600 dark:text-violet-400'
                  }`}></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{stage.level}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{stage.range}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {stage.lessons.map((lesson, lessonIndex) => {
                  const stageNumber = stage.startNumber + lessonIndex;
                  const status = getStageStatus(stageNumber);
                  
                  return (
                    <div 
                      key={lessonIndex}
                      className={`flex items-center p-3 rounded-lg ${
                        status === 'completed' 
                          ? 'bg-emerald-50 dark:bg-emerald-900/20' 
                          : status === 'current'
                          ? 'bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-700'
                          : 'bg-slate-50 dark:bg-slate-700/50'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
                        status === 'completed'
                          ? 'bg-emerald-500'
                          : status === 'current'
                          ? 'bg-brand-500'
                          : 'bg-slate-300 dark:bg-slate-600'
                      }`}>
                        <i className={`text-white text-xs ${
                          status === 'completed'
                            ? 'fas fa-check'
                            : status === 'current'
                            ? 'fas fa-play'
                            : 'fas fa-lock text-slate-500'
                        }`}></i>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm">{lesson.title}</div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">{lesson.description}</div>
                      </div>
                    </div>
                  );
                })}
                
                <div className="pt-2">
                  <Button
                    variant="ghost"
                    className="text-brand-600 dark:text-brand-400 text-sm font-medium hover:underline p-0 h-auto"
                  >
                    {stage.level === 'Beginner' ? `View all ${stage.totalLessons} stages` : 
                     stage.level === 'Intermediate' ? 'Unlock after completing Beginner' :
                     'Unlock after completing Intermediate'
                    }
                    {stage.level === 'Beginner' && <i className="fas fa-arrow-right ml-1"></i>}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Interactive Lesson Preview */}
        <Card className="mt-16 p-8">
          <h3 className="text-2xl font-semibold mb-6">Current Lesson: Data Types</h3>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">Explanation</h4>
              <div className="prose dark:prose-invert prose-sm">
                <p>JavaScript has several basic data types that you'll use constantly. Understanding these fundamental types is crucial for effective programming.</p>
                
                <h5>Main Data Types:</h5>
                <ul>
                  <li><strong>String:</strong> Text data enclosed in quotes</li>
                  <li><strong>Number:</strong> Numeric values (integers and decimals)</li>
                  <li><strong>Boolean:</strong> True or false values</li>
                  <li><strong>Undefined:</strong> Variable declared but not assigned</li>
                  <li><strong>Null:</strong> Intentionally empty value</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Code Example</h4>
              <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm mb-4">
                <div className="text-gray-400">// String examples</div>
                <div><span className="text-blue-400">let</span> <span className="text-orange-300">name</span> = <span className="text-green-400">"JavaScript"</span>;</div>
                <div><span className="text-blue-400">let</span> <span className="text-orange-300">message</span> = <span className="text-green-400">'Hello World'</span>;</div>
                <br />
                <div className="text-gray-400">// Number examples</div>
                <div><span className="text-blue-400">let</span> <span className="text-orange-300">age</span> = <span className="text-purple-400">25</span>;</div>
                <div><span className="text-blue-400">let</span> <span className="text-orange-300">price</span> = <span className="text-purple-400">19.99</span>;</div>
                <br />
                <div className="text-gray-400">// Boolean examples</div>
                <div><span className="text-blue-400">let</span> <span className="text-orange-300">isStudent</span> = <span className="text-purple-400">true</span>;</div>
                <div><span className="text-blue-400">let</span> <span className="text-orange-300">hasJob</span> = <span className="text-purple-400">false</span>;</div>
              </div>
              
              <div className="bg-brand-50 dark:bg-brand-900/20 p-4 rounded-lg text-sm">
                <h4 className="font-semibold mb-2">Practice Exercise</h4>
                <p>Create variables for your personal information: name (string), age (number), and whether you're learning JavaScript (boolean).</p>
                <Button
                  size="sm"
                  className="mt-3 bg-brand-500 text-white hover:bg-brand-600 transition-colors"
                  onClick={scrollToCompiler}
                >
                  Try in Compiler
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
