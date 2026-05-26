"use client";

import React, { useState, useEffect } from "react";
import { Terminal } from "lucide-react";
import { usePreloader } from "./preloader";

const codeSnippets = [
  {
    language: "python",
    code: `# ETL Pipeline
def process_data():
    df = spark.read.parquet("s3://data/")
    df.transform().write.save()
    print("✓ Processed 100+ sources")`,
  },
  {
    language: "java",
    code: `// Spring Boot Microservice
@RestController
public class DataController {
    @GetMapping("/api/data")
    public ResponseEntity<Data> getData() {
        return ResponseEntity.ok(service.fetch());
    }
}`,
  },
  {
    language: "bash",
    code: `$ docker-compose up -d
✓ Starting Hadoop cluster...
✓ Starting Spark workers...
✓ All services running on AWS`,
  },
];

const TerminalCode = () => {
  const [currentSnippet, setCurrentSnippet] = useState(0);
  const [displayedCode, setDisplayedCode] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const { isLoading } = usePreloader();

  useEffect(() => {
    if (isLoading) return;

    const currentCode = codeSnippets[currentSnippet].code;

    if (charIndex < currentCode.length) {
      const timeout = setTimeout(() => {
        setDisplayedCode(currentCode.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 30);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCharIndex(0);
        setDisplayedCode("");
        setCurrentSnippet((prev) => (prev + 1) % codeSnippets.length);
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, currentSnippet, isLoading]);

  if (isLoading) return null;

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Terminal Window */}
      <div className="relative rounded-xl overflow-hidden shadow-2xl border border-slate-700/50 backdrop-blur-sm">
        {/* Terminal Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-4 py-3 flex items-center gap-2 border-b border-slate-700/50">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex-1 flex items-center justify-center gap-2">
            <Terminal size={14} className="text-slate-400" />
            <span className="text-xs font-mono text-slate-400">
              {codeSnippets[currentSnippet].language}
            </span>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="bg-gradient-to-br from-slate-900/95 to-slate-950/95 p-6 font-mono text-sm min-h-[200px]">
          <pre className="text-green-400 whitespace-pre-wrap">
            {displayedCode}
            <span className="animate-pulse">_</span>
          </pre>
        </div>

        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 pointer-events-none" />
      </div>

      {/* Snippet indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {codeSnippets.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentSnippet(index);
              setCharIndex(0);
              setDisplayedCode("");
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSnippet
                ? "bg-blue-500 w-8"
                : "bg-slate-600 hover:bg-slate-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TerminalCode;
