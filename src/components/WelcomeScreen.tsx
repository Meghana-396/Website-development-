import React from "react";
import { BookOpen, Code, Bot, Compass, FileText, Palette, Zap, Globe, ChevronRight, Sparkles } from "lucide-react";

interface WelcomeScreenProps {
  onStartCurriculum: () => void;
  onStartSandbox: () => void;
}

export default function WelcomeScreen({ onStartCurriculum, onStartSandbox }: WelcomeScreenProps) {
  const steps = [
    { icon: Compass, title: "1. Foundations", desc: "Understand how files, DNS, servers, and clients build the web." },
    { icon: FileText, title: "2. HTML Skeleton", desc: "Construct web structures using elements, attributes, and tags." },
    { icon: Palette, title: "3. CSS Wardrobe", desc: "Design stunning components with colors, spacing, and flexbox layouts." },
    { icon: Zap, title: "4. JS Interactivity", desc: "Add live spark and state variables to make pages react to clicks." },
    { icon: Globe, title: "5. Publish Live", desc: "Save files locally and deploy them live to the world for free." }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      {/* Hero Section */}
      <div className="text-center mb-12 animate-fade-in">
        <div className="inline-flex items-center space-x-1.5 bg-indigo-50 border border-indigo-100 px-3.5 py-1.5 rounded-full text-xs font-semibold text-indigo-700 mb-6 shadow-sm">
          <Sparkles className="h-3.5 w-3.5" />
          <span>The Ultimate Interactive Web Guide</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold font-sans text-slate-900 tracking-tight leading-none mb-4">
          Learn Website Building <br />
          <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-700 bg-clip-text text-transparent">
            From Absolute Scratch
          </span>
        </h1>
        
        <p className="max-w-xl mx-auto text-slate-600 text-sm md:text-base leading-relaxed">
          No experience? No problem. Web development is a craft of small blocks. 
          Discover how HTML, CSS, and JS interact through structured lessons and a real-time coding sandbox.
        </p>
      </div>

      {/* Main Choice Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {/* Path 1: Curriculum */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5 transition duration-300 flex flex-col justify-between group shadow-sm">
          <div>
            <div className="h-12 w-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-5 group-hover:scale-105 transition-transform duration-300">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Guided Learning Path</h3>
            <p className="text-slate-600 text-xs leading-relaxed mb-6">
              Learn step-by-step through 5 interactive modules. Each module contains a core concept lesson, a diagnostic quiz, and a sandbox coding challenge to unlock the next step.
            </p>
          </div>
          <button
            onClick={onStartCurriculum}
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold text-xs py-3 rounded-xl transition flex items-center justify-center space-x-1 shadow-lg shadow-indigo-100 cursor-pointer"
          >
            <span>Begin Curriculum</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Path 2: Free Sandbox */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/5 transition duration-300 flex flex-col justify-between group shadow-sm">
          <div>
            <div className="h-12 w-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-5 group-hover:scale-105 transition-transform duration-300">
              <Code className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Sandbox Playground</h3>
            <p className="text-slate-600 text-xs leading-relaxed mb-6">
              Skip the lessons and jump straight into coding. Load full professional templates (like clickable mini-games or bio profiles), edit code freely, and inspect the real-time preview.
            </p>
          </div>
          <button
            onClick={onStartSandbox}
            className="w-full bg-white hover:bg-slate-50 active:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs py-3 rounded-xl transition flex items-center justify-center space-x-1 cursor-pointer shadow-sm"
          >
            <span>Open Code Sandbox</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Course Roadmap */}
      <div className="border-t border-slate-200 pt-10">
        <h4 className="text-xs font-semibold font-mono text-slate-400 uppercase tracking-widest text-center mb-8">
          The 5-Step Learning Roadmap
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((st, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm hover:border-slate-300 transition-colors">
              <div className="inline-flex h-8 w-8 rounded-lg bg-slate-50 border border-slate-100 items-center justify-center text-slate-600 mb-3">
                <st.icon className="h-4 w-4" />
              </div>
              <h5 className="font-sans font-semibold text-xs text-slate-800 mb-1">{st.title}</h5>
              <p className="text-[10px] text-slate-500 leading-normal">{st.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tutor Integration Callout */}
      <div className="mt-12 bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-start space-x-4">
          <div className="h-10 w-10 bg-white border border-indigo-200 rounded-xl flex items-center justify-center text-indigo-600 flex-shrink-0">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h5 className="font-sans font-bold text-xs text-indigo-950 mb-0.5">Need a guiding hand?</h5>
            <p className="text-[11px] text-indigo-800/80 leading-normal">
              Our <strong>Gemini AI Coding Coach</strong> is built right in. Click any tab or lesson, and consult the chat panel to get step-by-step guidance on any code snippet or concept.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
