export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string; // Markdown details
  analogy: {
    title: string;
    concept: string;
    comparison: string;
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index in options
  explanation: string;
}

export interface PracticeChallenge {
  id: string;
  title: string;
  instruction: string;
  starterCode: {
    html: string;
    css: string;
    js: string;
  };
  validation: {
    description: string;
    checkFn: (html: string, css: string, js: string) => boolean | string;
  };
  solutionHint: string;
}

export interface Module {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  iconName: string; // Lucide icon
  lessons: Lesson[];
  quiz: QuizQuestion[];
  challenge: PracticeChallenge;
}

export interface CodeTemplate {
  id: string;
  name: string;
  description: string;
  iconName: string;
  html: string;
  css: string;
  js: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
