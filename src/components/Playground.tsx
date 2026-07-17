import React, { useState, useEffect, useRef } from "react";
import { Play, RotateCcw, CheckCircle2, AlertCircle, Sparkles, FileCode, ExternalLink } from "lucide-react";
import { PracticeChallenge } from "../types";

interface PlaygroundProps {
  html: string;
  css: string;
  js: string;
  onChangeHtml: (val: string) => void;
  onChangeCss: (val: string) => void;
  onChangeJs: (val: string) => void;
  challenge?: PracticeChallenge;
  onChallengeSuccess?: () => void;
}

export default function Playground({
  html,
  css,
  js,
  onChangeHtml,
  onChangeCss,
  onChangeJs,
  challenge,
  onChallengeSuccess,
}: PlaygroundProps) {
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html");
  const [sandboxError, setSandboxError] = useState<string | null>(null);
  const [validationResult, setValidationResult] = useState<{ success: boolean; message: string } | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Generate the document source for the iframe
  const generateSrcDoc = () => {
    return `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Web Sandbox Preview</title>
          <style>
            ${css}
          </style>
        </head>
        <body>
          ${html}
          <script>
            // Reset error handling
            window.onerror = function(message, source, lineno, colno, error) {
              window.parent.postMessage({ type: 'sandbox-error', message: message }, '*');
              return false;
            };

            try {
              ${js}
            } catch (err) {
              window.parent.postMessage({ type: 'sandbox-error', message: err.message }, '*');
            }
          </script>
        </body>
      </html>
    `;
  };

  // Listen for iframe runtime errors
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === "sandbox-error") {
        setSandboxError(e.data.message);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  // Reset errors when code changes
  useEffect(() => {
    setSandboxError(null);
    setValidationResult(null);
  }, [html, css, js]);

  const handleRun = () => {
    setIsRefreshing(true);
    setSandboxError(null);
    if (iframeRef.current) {
      iframeRef.current.srcdoc = generateSrcDoc();
    }
    setTimeout(() => setIsRefreshing(false), 300);
  };

  // Initial load or code changed
  useEffect(() => {
    const timer = setTimeout(() => {
      if (iframeRef.current) {
        iframeRef.current.srcdoc = generateSrcDoc();
      }
    }, 400); // Debounce preview update slightly
    return () => clearTimeout(timer);
  }, [html, css, js]);

  // Handle Tab key in textareas (insert 2 spaces instead of moving focus)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>, setter: (val: string) => void) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.target as HTMLTextAreaElement;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const value = target.value;
      const newValue = value.substring(0, start) + "  " + value.substring(end);
      setter(newValue);
      
      // Reset cursor position
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      }, 0);
    }
  };

  const handleValidate = () => {
    if (!challenge) return;
    const result = challenge.validation.checkFn(html, css, js);
    if (result === true) {
      setValidationResult({ success: true, message: "Magnificent! You completed this challenge successfully!" });
      if (onChallengeSuccess) {
        onChallengeSuccess();
      }
    } else {
      setValidationResult({ success: false, message: result as string });
    }
  };

  const getCodeValue = () => {
    if (activeTab === "html") return html;
    if (activeTab === "css") return css;
    return js;
  };

  const getCodeSetter = () => {
    if (activeTab === "html") return onChangeHtml;
    if (activeTab === "css") return onChangeCss;
    return onChangeJs;
  };

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden shadow-md">
      {/* Editor & Preview Header */}
      <div className="flex justify-between items-center bg-slate-50 px-4 py-2 border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <FileCode className="h-5 w-5 text-indigo-600" />
          <span className="font-sans font-semibold text-slate-800 text-sm">Sandbox Playground</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleRun}
            className={`flex items-center space-x-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold border border-slate-200 shadow-sm transition cursor-pointer ${
              isRefreshing ? "animate-pulse" : ""
            }`}
          >
            <RotateCcw className={`h-3 w-3 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>Force Refresh</span>
          </button>
          
          {challenge && (
            <button
              onClick={handleValidate}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-lg text-xs font-bold transition shadow-md shadow-indigo-100 cursor-pointer"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Validate Code</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid Layout (Top half code, bottom preview or side-by-side depending on screen) */}
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden min-h-[400px]">
        {/* Code Editor Column */}
        <div className="flex flex-col w-full lg:w-1/2 border-b lg:border-b-0 lg:border-r border-slate-200">
          {/* Tab Selector */}
          <div className="flex bg-slate-50 border-b border-slate-200 p-1">
            <button
              onClick={() => setActiveTab("html")}
              className={`flex-1 text-center py-2 text-xs font-semibold rounded-md font-mono transition cursor-pointer ${
                activeTab === "html"
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-100"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              index.html
            </button>
            <button
              onClick={() => setActiveTab("css")}
              className={`flex-1 text-center py-2 text-xs font-semibold rounded-md font-mono transition cursor-pointer ${
                activeTab === "css"
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-100"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              style.css
            </button>
            <button
              onClick={() => setActiveTab("js")}
              className={`flex-1 text-center py-2 text-xs font-semibold rounded-md font-mono transition cursor-pointer ${
                activeTab === "js"
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-100"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              app.js
            </button>
          </div>

          {/* Code Textarea Area */}
          <div className="flex-1 relative bg-[#0d1117] font-mono">
            <textarea
              value={getCodeValue()}
              onChange={(e) => getCodeSetter()(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, getCodeSetter())}
              className="w-full h-full p-4 bg-transparent text-[#c9d1d9] font-mono text-xs focus:outline-none resize-none leading-relaxed overflow-y-auto"
              style={{ tabSize: 2, MozTabSize: 2 }}
              spellCheck="false"
              placeholder={
                activeTab === "html"
                  ? "<!-- Type HTML structural tags here -->"
                  : activeTab === "css"
                  ? "/* Type CSS design styles here */"
                  : "// Type JavaScript interactive triggers here"
              }
            />
          </div>
        </div>

        {/* Live Preview Column */}
        <div className="flex flex-col w-full lg:w-1/2 bg-slate-50">
          {/* Preview Title */}
          <div className="flex items-center space-x-2 bg-slate-100/50 px-3 py-2 border-b border-slate-200 text-xs font-semibold text-slate-500">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span>Live Interactive Preview</span>
          </div>

          {/* IFrame Rendering Container */}
          <div className="flex-1 bg-white relative">
            <iframe
              ref={iframeRef}
              title="Interactive Sandbox Preview"
              sandbox="allow-scripts"
              className="w-full h-full border-none bg-white"
            />
          </div>

          {/* Sandbox Error Overlay */}
          {sandboxError && (
            <div className="bg-red-50 text-red-900 px-4 py-2 border-t border-red-200 flex items-start space-x-2 font-mono text-xs leading-normal animate-slide-up">
              <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold text-red-600">JavaScript Error: </strong>
                <span>{sandboxError}</span>
              </div>
            </div>
          )}

          {/* Validation Banner */}
          {validationResult && (
            <div
              className={`px-4 py-3 border-t font-sans text-xs flex items-start space-x-2.5 leading-relaxed ${
                validationResult.success
                  ? "bg-emerald-50 text-emerald-950 border-emerald-200"
                  : "bg-amber-50 text-amber-950 border-amber-200"
              }`}
            >
              {validationResult.success ? (
                <Sparkles className="h-5 w-5 text-emerald-600 flex-shrink-0 animate-bounce" />
              ) : (
                <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0" />
              )}
              <div className="flex-1">
                <strong className="font-semibold block mb-0.5 text-sm">
                  {validationResult.success ? "Challenge Unlocked! 🎉" : "Keep tweaking! 🔧"}
                </strong>
                <span>{validationResult.message}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
