"use client";

import React from "react";
import {
  SiPython,
  SiSpring,
  SiApachespark,
  SiApachehadoop,
  SiDocker,
  SiAmazonaws,
  SiMongodb,
  SiPostgresql,
  SiKubernetes,
  SiTypescript
} from "react-icons/si";
import { Database, Cloud } from "lucide-react";
import { usePreloader } from "./preloader";

const techStack = [
  { icon: SiPython, name: "Python", color: "#3776AB", delay: 0 },
  { icon: SiSpring, name: "Spring Boot", color: "#6DB33F", delay: 0.2 },
  { icon: SiApachespark, name: "Spark", color: "#E25A1C", delay: 0.4 },
  { icon: SiApachehadoop, name: "Hadoop", color: "#66CCFF", delay: 0.6 },
  { icon: SiDocker, name: "Docker", color: "#2496ED", delay: 0.8 },
  { icon: SiAmazonaws, name: "AWS", color: "#FF9900", delay: 1.0 },
  { icon: SiPostgresql, name: "PostgreSQL", color: "#336791", delay: 1.2 },
  { icon: SiMongodb, name: "MongoDB", color: "#47A248", delay: 1.4 },
  { icon: SiKubernetes, name: "K8s", color: "#326CE5", delay: 1.6 },
  { icon: SiTypescript, name: "TypeScript", color: "#3178C6", delay: 1.8 },
];

const FloatingTechStack = () => {
  const { isLoading } = usePreloader();

  if (isLoading) return null;

  return (
    <div className="relative w-full h-full hidden md:flex items-center justify-center">
      <div className="relative w-[500px] h-[500px]">
        {/* Central glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl animate-glow-pulse" />

        {/* Floating tech icons */}
        {techStack.map((tech, index) => {
          const Icon = tech.icon;
          const angle = (index / techStack.length) * 2 * Math.PI;
          const radius = 180;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <div
              key={tech.name}
              className="absolute top-1/2 left-1/2 group cursor-pointer"
              style={{
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                animation: `float-slow ${6 + index * 0.5}s ease-in-out infinite`,
                animationDelay: `${tech.delay}s`,
              }}
            >
              <div className="relative">
                {/* Glow effect on hover */}
                <div
                  className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-300"
                  style={{ backgroundColor: tech.color }}
                />

                {/* Icon container */}
                <div className="relative p-4 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 group-hover:border-slate-500/50 transition-all duration-300 group-hover:scale-110">
                  <Icon
                    size={32}
                    style={{ color: tech.color }}
                    className="drop-shadow-lg"
                  />
                </div>

                {/* Tooltip */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium whitespace-nowrap">
                    {tech.name}
                  </div>
                </div>

                {/* Connecting lines */}
                <svg
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20"
                  width={Math.abs(x) * 2 + 50}
                  height={Math.abs(y) * 2 + 50}
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}rad)`,
                  }}
                >
                  <line
                    x1="0"
                    y1="0"
                    x2={radius}
                    y2="0"
                    stroke={tech.color}
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    className="group-hover:opacity-60 transition-opacity"
                  />
                </svg>
              </div>
            </div>
          );
        })}

        {/* Center icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-xl opacity-50 animate-pulse" />
            <div className="relative p-6 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-slate-700">
              <Database size={48} className="text-blue-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingTechStack;
