"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { BlurIn } from "../reveal-animations";
import TerminalCode from "../terminal-code";
import { config } from "@/data/config";
import { Briefcase, MapPin, Mail } from "lucide-react";

const AboutTerminalSection = () => {
  return (
    <section
      id="about-terminal"
      className={cn(
        "relative w-full min-h-screen py-20 px-4 md:px-8",
        "flex items-center justify-center"
      )}
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - About info */}
          <div className="space-y-6">
            <BlurIn delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                Building Data Pipelines
                <br />
                That Scale
              </h2>
            </BlurIn>

            <BlurIn delay={0.4}>
              <p className="text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
                {config.bio}
              </p>
            </BlurIn>

            <BlurIn delay={0.6}>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-600 dark:text-zinc-400">
                  <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <Briefcase size={18} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{config.position}</p>
                    <p className="text-xs text-slate-500 dark:text-zinc-500">
                      {config.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-600 dark:text-zinc-400">
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
                    <MapPin size={18} className="text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{config.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-600 dark:text-zinc-400">
                  <div className="p-2 rounded-lg bg-pink-500/10 border border-pink-500/20">
                    <Mail size={18} className="text-pink-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{config.email}</p>
                  </div>
                </div>
              </div>
            </BlurIn>

            <BlurIn delay={0.8}>
              <div className="pt-4">
                <h3 className="text-xl font-semibold mb-3 text-slate-700 dark:text-zinc-200">
                  Current Focus
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Spring Boot",
                    ".NET Core",
                    "Microservices",
                    "ETL Pipelines",
                    "Big Data",
                    "Cloud Infrastructure",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 text-slate-700 dark:text-zinc-300 hover:scale-105 transition-transform cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </BlurIn>
          </div>

          {/* Right side - Terminal */}
          <BlurIn delay={1}>
            <TerminalCode />
          </BlurIn>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
};

export default AboutTerminalSection;
