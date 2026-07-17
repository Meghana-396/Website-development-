import React, { useState, useEffect } from "react";
import {
  Compass,
  FileText,
  Palette,
  Zap,
  Globe,
  File,
  User,
  Flame,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Award,
  Sparkles,
  CheckCircle2,
  Lock,
  Home,
  Code,
  Menu,
  X,
  HelpCircle,
  Lightbulb,
  RotateCcw
} from "lucide-react";
import Markdown from "react-markdown";
import WelcomeScreen from "./components/WelcomeScreen";
import Playground from "./components/Playground";
import AITutor from "./components/AITutor";
import Quiz from "./components/Quiz";
import { MODULES, TEMPLATES } from "./data/modules";
import { CodeTemplate, Module } from "./types";

// Icon Map to dynamically render Lucide components based on string identifiers
const IconMap: Record<string, React.ComponentType<any>> = {
  Compass,
  FileText,
  Palette,
  Zap,
  Globe,
  File,
  User,
  Flame
};

export default function App() {
  const [view, setView] = useState<"welcome" | "curriculum" | "sandbox">("welcome");
  
  // Curriculum progress states (persisted in localStorage)
  const [activeModuleIdx, setActiveModuleIdx] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"learn" | "quiz" | "challenge">("learn");
  const [activeLessonIdx, setActiveLessonIdx] = useState<number>(0);
  
  const [unlockedModules, setUnlockedModules] = useState<string[]>(["m1"]);
  const [completedQuizzes, setCompletedQuizzes] = useState<string[]>([]);
  const [completedChallenges, setCompletedChallenges] = useState<string[]>([]);

  // Sandbox state
  const [sandboxHtml, setSandboxHtml] = useState(TEMPLATES[1].html);
  const [sandboxCss, setSandboxCss] = useState(TEMPLATES[1].css);
  const [sandboxJs, setSandboxJs] = useState(TEMPLATES[1].js);
  const [activeTemplateId, setActiveTemplateId] = useState(TEMPLATES[1].id);

  // Curriculum Code State (saves user code per module so they don't lose progress when switching tabs!)
  const [curriculumCodes, setCurriculumCodes] = useState<Record<string, { html: string; css: string; js: string }>>({});

  // Mobile layout state toggles
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [mobileTutorOpen, setMobileTutorOpen] = useState(false);

  // Challenge hints toggles
  const [showHint, setShowHint] = useState(false);

  // Load progress from localStorage on startup
  useEffect(() => {
    try {
      const savedUnlocked = localStorage.getItem("web_guide_unlocked");
      const savedQuizzes = localStorage.getItem("web_guide_quizzes");
      const savedChallenges = localStorage.getItem("web_guide_challenges");
      const savedCodes = localStorage.getItem("web_guide_codes");

      if (savedUnlocked) setUnlockedModules(JSON.parse(savedUnlocked));
      if (savedQuizzes) setCompletedQuizzes(JSON.parse(savedQuizzes));
      if (savedChallenges) setCompletedChallenges(JSON.parse(savedChallenges));
      if (savedCodes) setCurriculumCodes(JSON.parse(savedCodes));
    } catch (e) {
      console.error("Failed to load progress from localStorage:", e);
    }
  }, []);

  // Save progress changes
  const saveProgress = (
    unlocked: string[],
    quizzes: string[],
    challenges: string[],
    codes = curriculumCodes
  ) => {
    try {
      localStorage.setItem("web_guide_unlocked", JSON.stringify(unlocked));
      localStorage.setItem("web_guide_quizzes", JSON.stringify(quizzes));
      localStorage.setItem("web_guide_challenges", JSON.stringify(challenges));
      localStorage.setItem("web_guide_codes", JSON.stringify(codes));
    } catch (e) {
      console.error("Failed to save progress to localStorage:", e);
    }
  };

  const currentModule = MODULES[activeModuleIdx];

  // Helper to retrieve the current HTML/CSS/JS for the active challenge
  const getCurriculumCode = (type: "html" | "css" | "js") => {
    const saved = curriculumCodes[currentModule.id];
    if (saved) return saved[type];
    return currentModule.challenge.starterCode[type];
  };

  const updateCurriculumCode = (type: "html" | "css" | "js", newVal: string) => {
    const currentCodeObj = curriculumCodes[currentModule.id] || { ...currentModule.challenge.starterCode };
    const updated = {
      ...currentCodeObj,
      [type]: newVal
    };
    const newCodes = {
      ...curriculumCodes,
      [currentModule.id]: updated
    };
    setCurriculumCodes(newCodes);
    saveProgress(unlockedModules, completedQuizzes, completedChallenges, newCodes);
  };

  // Resets the active challenge code to default starter state
  const handleResetChallenge = () => {
    if (window.confirm("Are you sure you want to reset your code to the starter template for this challenge?")) {
      const newCodes = { ...curriculumCodes };
      delete newCodes[currentModule.id];
      setCurriculumCodes(newCodes);
      saveProgress(unlockedModules, completedQuizzes, completedChallenges, newCodes);
      setShowHint(false);
    }
  };

  // Handle successful quiz completion
  const handleQuizComplete = (score: number) => {
    if (!completedQuizzes.includes(currentModule.id)) {
      const nextQuizzes = [...completedQuizzes, currentModule.id];
      setCompletedQuizzes(nextQuizzes);
      saveProgress(unlockedModules, nextQuizzes, completedChallenges);
    }
    // Shift view automatically to challenge after brief delay
    setTimeout(() => {
      setActiveTab("challenge");
    }, 1500);
  };

  // Handle successful challenge validation
  const handleChallengeSuccess = () => {
    const nextChallenges = completedChallenges.includes(currentModule.id)
      ? completedChallenges
      : [...completedChallenges, currentModule.id];
    setCompletedChallenges(nextChallenges);

    // Unlock the next module in the sequence!
    let nextUnlocked = [...unlockedModules];
    const nextIdx = activeModuleIdx + 1;
    if (nextIdx < MODULES.length) {
      const nextMod = MODULES[nextIdx];
      if (!nextUnlocked.includes(nextMod.id)) {
        nextUnlocked.push(nextMod.id);
      }
    }
    setUnlockedModules(nextUnlocked);
    saveProgress(nextUnlocked, completedQuizzes, nextChallenges);
  };

  const handleLoadTemplate = (template: CodeTemplate) => {
    setSandboxHtml(template.html);
    setSandboxCss(template.css);
    setSandboxJs(template.js);
    setActiveTemplateId(template.id);
  };

  // Calculate overall learning progress percentage
  const totalItems = MODULES.length * 2; // Quiz + Challenge for each module
  const completedItems = completedQuizzes.length + completedChallenges.length;
  const progressPercent = Math.round((completedItems / totalItems) * 100);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#F8FAFC] text-slate-800 font-sans">
      {/* GLOBAL HEADER */}
      <header className="flex items-center justify-between bg-white border-b border-slate-200 px-4 md:px-6 py-3 z-30 shadow-sm">
        <div className="flex items-center space-x-3">
          {view !== "welcome" && (
            <button
              onClick={() => {
                setView("welcome");
                setMobileSidebarOpen(false);
              }}
              className="text-slate-500 hover:text-slate-800 transition p-1.5 bg-white rounded-md border border-slate-200 shadow-sm cursor-pointer"
            >
              <Home className="h-4 w-4" />
            </button>
          )}
          <div className="flex flex-col">
            <span className="font-sans font-extrabold text-sm md:text-base tracking-tight text-slate-900">
              Beginner's Website Building Guide
            </span>
            <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono mt-0.5">
              <span>Interactive Workshop</span>
              {view !== "welcome" && (
                <>
                  <span>•</span>
                  <span className="text-indigo-600 font-semibold">Progress: {progressPercent}%</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Navigation Modes */}
        <div className="hidden md:flex items-center space-x-2 bg-slate-100 p-1 rounded-lg border border-slate-200/80">
          <button
            onClick={() => setView("welcome")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
              view === "welcome" ? "bg-white text-slate-950 shadow-sm" : "text-slate-600 hover:text-slate-950"
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => {
              setView("curriculum");
              setActiveTab("learn");
              setActiveLessonIdx(0);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
              view === "curriculum" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-950"
            }`}
          >
            Guided Curriculum
          </button>
          <button
            onClick={() => setView("sandbox")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
              view === "sandbox" ? "bg-emerald-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-950"
            }`}
          >
            Free Sandbox
          </button>
        </div>

        {/* Right Buttons / Mobile Controls */}
        <div className="flex items-center space-x-2">
          {view === "curriculum" && (
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="md:hidden text-slate-600 hover:text-slate-900 p-1.5 bg-white border border-slate-200 rounded-lg cursor-pointer shadow-sm"
            >
              {mobileSidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          )}

          {view !== "welcome" && (
            <button
              onClick={() => setMobileTutorOpen(!mobileTutorOpen)}
              className="lg:hidden text-indigo-600 hover:text-indigo-800 p-1.5 bg-indigo-50 border border-indigo-100 rounded-lg font-bold text-xs flex items-center space-x-1 cursor-pointer shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">AI Coach</span>
            </button>
          )}
        </div>
      </header>

      {/* MOBILE NAVIGATION OVERLAY (for small screens) */}
      {view !== "welcome" && (
        <div className="md:hidden flex justify-around bg-white border-b border-slate-200 py-1.5 z-20 shadow-sm">
          <button
            onClick={() => {
              setView("welcome");
              setMobileSidebarOpen(false);
            }}
            className="text-xs py-1 px-3 rounded-md font-medium transition text-slate-500 hover:text-slate-800"
          >
            Dashboard
          </button>
          <button
            onClick={() => {
              setView("curriculum");
              setMobileSidebarOpen(false);
            }}
            className={`text-xs py-1 px-3 rounded-md font-medium transition ${
              view === "curriculum" ? "text-indigo-600 bg-indigo-50 font-bold" : "text-slate-500"
            }`}
          >
            Curriculum
          </button>
          <button
            onClick={() => {
              setView("sandbox");
              setMobileSidebarOpen(false);
            }}
            className={`text-xs py-1 px-3 rounded-md font-medium transition ${
              view === "sandbox" ? "text-emerald-600 bg-emerald-50 font-bold" : "text-slate-500"
            }`}
          >
            Sandbox
          </button>
        </div>
      )}

      {/* MAIN VIEW CONTROLLER */}
      <main className="flex-1 overflow-hidden relative">
        {view === "welcome" ? (
          <div className="h-full overflow-y-auto bg-[#F8FAFC]">
            <WelcomeScreen
              onStartCurriculum={() => {
                setView("curriculum");
                setActiveModuleIdx(0);
                setActiveTab("learn");
                setActiveLessonIdx(0);
              }}
              onStartSandbox={() => {
                setView("sandbox");
              }}
            />
          </div>
        ) : view === "curriculum" ? (
          /* CURRICULUM SCREEN (3-Column Layout: Sidebar + Workshop Content + AI Tutor) */
          <div className="flex h-full relative">
            {/* 1. Sidebar Panel (Module Directory) */}
            <aside
              className={`absolute md:relative top-0 bottom-0 left-0 w-64 bg-white border-r border-slate-200 flex flex-col z-20 transition-transform duration-300 transform ${
                mobileSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
              }`}
            >
              {/* Sidebar Header */}
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest">
                  Modules Outline
                </span>
                <span className="text-[10px] bg-indigo-50 text-indigo-600 border border-indigo-100 px-2 py-0.5 rounded-full font-bold">
                  {completedChallenges.length} / {MODULES.length} Done
                </span>
              </div>

              {/* Progress Ring / Dashboard Callout inside Sidebar */}
              <div className="p-4 border-b border-slate-200 bg-slate-50/50">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5 font-sans">
                  <span>Overall Curriculum Mastery</span>
                  <span className="font-mono text-slate-800 font-bold">{progressPercent}%</span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Modules List */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {MODULES.map((mod, index) => {
                  const isUnlocked = unlockedModules.includes(mod.id);
                  const isActive = activeModuleIdx === index;
                  const isQuizDone = completedQuizzes.includes(mod.id);
                  const isChallengeDone = completedChallenges.includes(mod.id);
                  
                  const ModIcon = IconMap[mod.iconName] || Compass;

                  return (
                    <button
                      key={mod.id}
                      disabled={!isUnlocked}
                      onClick={() => {
                        setActiveModuleIdx(index);
                        setActiveTab("learn");
                        setActiveLessonIdx(0);
                        setMobileSidebarOpen(false);
                      }}
                      className={`w-full text-left p-3 rounded-lg border transition flex items-start space-x-3 cursor-pointer ${
                        isActive
                          ? "bg-indigo-50/70 border-indigo-100 text-indigo-950"
                          : isUnlocked
                          ? "bg-transparent border-transparent hover:bg-slate-50 text-slate-700"
                          : "opacity-50 border-transparent text-slate-400 cursor-not-allowed"
                      }`}
                    >
                      {/* Icon */}
                      <div className={`mt-0.5 flex-shrink-0 p-1.5 rounded-md ${
                        isActive 
                          ? "bg-indigo-600 text-white" 
                          : isUnlocked 
                          ? "bg-slate-100 text-slate-500" 
                          : "bg-slate-50 text-slate-400"
                      }`}>
                        {isUnlocked ? <ModIcon className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                            Module {index + 1}
                          </span>
                          {isChallengeDone && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          )}
                        </div>
                        <h4 className="text-xs font-bold leading-snug truncate mt-0.5 text-slate-800">
                          {mod.title}
                        </h4>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Backdrop for Mobile Sidebar overlay */}
            {mobileSidebarOpen && (
              <div
                onClick={() => setMobileSidebarOpen(false)}
                className="absolute inset-0 bg-slate-900/40 z-10 md:hidden"
              />
            )}

            {/* 2. Main Center Workshop (Lesson, Quiz, or Practice Sandbox) */}
            <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
              {/* Tab Selector Header */}
              <div className="flex border-b border-slate-200 bg-slate-50/50 p-2">
                <div className="flex space-x-1 bg-slate-200/50 p-1 rounded-lg border border-slate-200/60 w-full sm:w-auto">
                  <button
                    onClick={() => setActiveTab("learn")}
                    className={`flex-1 sm:flex-initial text-center px-4 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
                      activeTab === "learn"
                        ? "bg-white text-indigo-700 border border-slate-200/80 shadow-sm font-bold"
                        : "text-slate-600 hover:text-slate-800"
                    }`}
                  >
                    📖 Learn Lesson
                  </button>
                  <button
                    onClick={() => setActiveTab("quiz")}
                    className={`flex-1 sm:flex-initial text-center px-4 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
                      activeTab === "quiz"
                        ? "bg-white text-indigo-700 border border-slate-200/80 shadow-sm font-bold"
                        : "text-slate-600 hover:text-slate-800"
                    }`}
                  >
                    ✏️ Diagnostic Quiz
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("challenge");
                      setShowHint(false);
                    }}
                    className={`flex-1 sm:flex-initial text-center px-4 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
                      activeTab === "challenge"
                        ? "bg-white text-indigo-700 border border-slate-200/80 shadow-sm font-bold"
                        : "text-slate-600 hover:text-slate-800"
                    }`}
                  >
                    🛠️ Practice Sandbox
                  </button>
                </div>
              </div>

              {/* Curriculum Content Container */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6">
                {activeTab === "learn" ? (
                  /* TAB: LEARN LESSONS */
                  <div className="max-w-3xl mx-auto space-y-6">
                    <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                      <span className="uppercase tracking-widest">{currentModule.shortTitle}</span>
                      <span>Lesson {activeLessonIdx + 1} of {currentModule.lessons.length}</span>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
                      <h2 className="text-xl md:text-2xl font-bold font-sans text-slate-900 border-b border-slate-100 pb-3 mb-5 leading-tight">
                        {currentModule.lessons[activeLessonIdx].title}
                      </h2>

                      {/* Main Markdown Content */}
                      <div className="markdown-body">
                        <Markdown>{currentModule.lessons[activeLessonIdx].content}</Markdown>
                      </div>

                      {/* Analogy Box */}
                      {currentModule.lessons[activeLessonIdx].analogy && (
                        <div className="mt-8 bg-indigo-50/50 border-l-4 border-indigo-600 border-r border-y border-indigo-100 rounded-r-xl p-5 shadow-inner">
                          <div className="flex items-center space-x-2 text-indigo-700 font-bold text-xs uppercase tracking-wider mb-2 font-mono">
                            <Lightbulb className="h-4 w-4 text-amber-500" />
                            <span>Analogy Spotlight: {currentModule.lessons[activeLessonIdx].analogy.title}</span>
                          </div>
                          <strong className="text-xs text-indigo-950 block mb-1">
                            {currentModule.lessons[activeLessonIdx].analogy.concept}
                          </strong>
                          <p className="text-xs text-indigo-900/95 leading-relaxed font-sans m-0">
                            {currentModule.lessons[activeLessonIdx].analogy.comparison}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Lesson Footer Navigation */}
                    <div className="flex justify-between items-center bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm">
                      {activeLessonIdx > 0 ? (
                        <button
                          onClick={() => setActiveLessonIdx((p) => p - 1)}
                          className="flex items-center space-x-1 text-xs font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          <span>Previous Lesson</span>
                        </button>
                      ) : (
                        <div />
                      )}

                      {activeLessonIdx < currentModule.lessons.length - 1 ? (
                        <button
                          onClick={() => setActiveLessonIdx((p) => p + 1)}
                          className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold text-xs px-4 py-2 rounded-lg shadow-sm shadow-indigo-100 transition flex items-center space-x-1 cursor-pointer"
                        >
                          <span>Next Lesson</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => setActiveTab("quiz")}
                          className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold text-xs px-5 py-2.5 rounded-lg transition flex items-center space-x-1 shadow-lg shadow-indigo-100 cursor-pointer animate-bounce"
                        >
                          <span>Take Diagnostic Quiz ✏️</span>
                        </button>
                      )}
                    </div>
                  </div>
                ) : activeTab === "quiz" ? (
                  /* TAB: DIAGNOSTIC QUIZ */
                  <div className="max-w-2xl mx-auto py-4">
                    <Quiz questions={currentModule.quiz} onQuizComplete={handleQuizComplete} />
                  </div>
                ) : (
                  /* TAB: PRACTICE SANDBOX CHALLENGE */
                  <div className="flex flex-col h-full space-y-4">
                    {/* Challenge Instruction Panel */}
                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col md:flex-row gap-4 items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-2 font-mono">
                          <Award className="h-4 w-4" />
                          <span>PRACTICE CHALLENGE: {currentModule.challenge.title}</span>
                        </div>
                        <p className="text-slate-600 text-xs leading-relaxed font-sans">
                          {currentModule.challenge.instruction}
                        </p>
                        
                        {showHint ? (
                          <div className="mt-3 bg-indigo-50/70 text-indigo-900 border border-indigo-100 rounded-lg p-3 text-xs leading-normal font-mono">
                            <strong className="block mb-1 font-sans text-indigo-950">💡 Guided Hint:</strong>
                            {currentModule.challenge.solutionHint}
                          </div>
                        ) : (
                          <button
                            onClick={() => setShowHint(true)}
                            className="mt-3 text-[10px] font-mono text-indigo-600 hover:text-indigo-700 underline cursor-pointer"
                          >
                            Need a helpful hint?
                          </button>
                        )}
                      </div>

                      <div className="flex flex-row md:flex-col gap-2 flex-shrink-0 w-full md:w-auto">
                        <button
                          onClick={handleResetChallenge}
                          className="flex-1 md:flex-initial flex items-center justify-center space-x-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold shadow-sm cursor-pointer transition"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Reset Code</span>
                        </button>
                      </div>
                    </div>

                    {/* Integrated Live Playground */}
                    <div className="flex-1 min-h-[450px]">
                      <Playground
                        html={getCurriculumCode("html")}
                        css={getCurriculumCode("css")}
                        js={getCurriculumCode("js")}
                        onChangeHtml={(val) => updateCurriculumCode("html", val)}
                        onChangeCss={(val) => updateCurriculumCode("css", val)}
                        onChangeJs={(val) => updateCurriculumCode("js", val)}
                        challenge={currentModule.challenge}
                        onChallengeSuccess={handleChallengeSuccess}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 3. Right Sidebar Panel (AI Learning Tutor Chat) */}
            <aside
              className={`absolute lg:relative top-0 bottom-0 right-0 w-80 bg-white border-l border-slate-200 flex flex-col z-25 transition-transform duration-300 transform ${
                mobileTutorOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
              }`}
            >
              {/* Mobile overlay close button */}
              <div className="lg:hidden p-3 bg-slate-50 border-b border-slate-200 flex justify-end">
                <button
                  onClick={() => setMobileTutorOpen(false)}
                  className="text-slate-500 hover:text-slate-800 p-1 bg-slate-100 rounded-md border border-slate-200 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1">
                <AITutor
                  currentModule={currentModule.title}
                  currentCode={`/* CURRENT HTML */\n${getCurriculumCode("html")}\n\n/* CURRENT CSS */\n${getCurriculumCode("css")}\n\n/* CURRENT JS */\n${getCurriculumCode("js")}`}
                />
              </div>
            </aside>
          </div>
        ) : (
          /* FREE SANDBOX MODE SCREEN */
          <div className="flex h-full relative">
            {/* 1. Left Sidebar: Template Directory & checklist */}
            <aside
              className={`absolute md:relative top-0 bottom-0 left-0 w-64 bg-white border-r border-slate-200 flex flex-col z-20 transition-transform duration-300 transform ${
                mobileSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
              }`}
            >
              <div className="p-4 bg-slate-50 border-b border-slate-200">
                <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest">
                  Template Library
                </span>
                <p className="text-[10px] text-slate-500 mt-1 leading-normal font-sans">
                  Load a functional web design below to tinker with.
                </p>
              </div>

              {/* Templates deck */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {TEMPLATES.map((tmpl) => {
                  const TmplIcon = IconMap[tmpl.iconName] || File;
                  const isSelected = activeTemplateId === tmpl.id;

                  return (
                    <button
                      key={tmpl.id}
                      onClick={() => handleLoadTemplate(tmpl)}
                      className={`w-full text-left p-3 rounded-xl border transition flex items-start space-x-3 cursor-pointer ${
                        isSelected
                          ? "bg-emerald-50 border-emerald-100 text-emerald-950"
                          : "bg-transparent border-transparent hover:bg-slate-50 text-slate-500 hover:text-slate-700"
                      }`}
                    >
                      <div className={`mt-0.5 p-1.5 rounded-lg flex-shrink-0 ${
                        isSelected ? "bg-emerald-600 text-white shadow-sm" : "bg-slate-100 text-slate-500"
                      }`}>
                        <TmplIcon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className={`text-xs font-bold ${isSelected ? "text-emerald-950" : "text-slate-700"}`}>
                          {tmpl.name}
                        </h4>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-normal font-sans">
                          {tmpl.description}
                        </p>
                      </div>
                    </button>
                  );
                })}

                {/* Self-Check Guidelines Card */}
                <div className="border border-indigo-100 bg-indigo-50/40 rounded-xl p-4 mt-6">
                  <h5 className="font-sans font-bold text-xs text-indigo-950 mb-2 flex items-center space-x-1">
                    <HelpCircle className="h-3.5 w-3.5 text-indigo-600" />
                    <span>Tinkering Guidelines</span>
                  </h5>
                  <ul className="text-[10px] text-indigo-900/90 space-y-1.5 leading-relaxed font-sans list-none p-0">
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-1.5 font-bold">✓</span>
                      <span>Modify styles dynamically in <strong>style.css</strong>.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-1.5 font-bold">✓</span>
                      <span>Write dynamic state variables in <strong>app.js</strong>.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-1.5 font-bold">✓</span>
                      <span>Ask our AI Tutor for code reviews or features!</span>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>

            {/* 2. Center Panel: Core Sandbox Playground */}
            <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC] p-4">
              <Playground
                html={sandboxHtml}
                css={sandboxCss}
                js={sandboxJs}
                onChangeHtml={setSandboxHtml}
                onChangeCss={setSandboxCss}
                onChangeJs={setSandboxJs}
              />
            </div>

            {/* 3. Right Panel: Coach Chat */}
            <aside
              className={`absolute lg:relative top-0 bottom-0 right-0 w-80 bg-white border-l border-slate-200 flex flex-col z-25 transition-transform duration-300 transform ${
                mobileTutorOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
              }`}
            >
              <div className="lg:hidden p-3 bg-slate-50 border-b border-slate-200 flex justify-end">
                <button
                  onClick={() => setMobileTutorOpen(false)}
                  className="text-slate-500 hover:text-slate-800 p-1 bg-slate-100 rounded-md border border-slate-200 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1">
                <AITutor
                  currentModule="Free Tinkering Sandbox"
                  currentCode={`/* CURRENT HTML */\n${sandboxHtml}\n\n/* CURRENT CSS */\n${sandboxCss}\n\n/* CURRENT JS */\n${sandboxJs}`}
                />
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
