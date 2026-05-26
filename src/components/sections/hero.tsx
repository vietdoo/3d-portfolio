"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { File, Sparkles, Code2, Database } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import FloatingTechStack from "../floating-tech-stack";

const AnimatedCounter = ({ end, duration = 2000, suffix = "" }: { end: number | string, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const { isLoading } = usePreloader();

  useEffect(() => {
    if (isLoading) return;

    if (typeof end === 'string') {
      setCount(end as any);
      return;
    }

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isLoading]);

  return <span>{typeof count === 'number' ? count : count}{suffix}</span>;
};

const TypingAnimation = ({ texts, typingSpeed = 150, deletingSpeed = 100, delayBetween = 2000 }: {
  texts: string[],
  typingSpeed?: number,
  deletingSpeed?: number,
  delayBetween?: number
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const { isLoading } = usePreloader();

  useEffect(() => {
    if (isLoading) return;

    const targetText = texts[currentTextIndex];

    if (!isDeleting && currentText === targetText) {
      setTimeout(() => setIsDeleting(true), delayBetween);
      return;
    }

    if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(
      () => {
        setCurrentText(
          isDeleting
            ? targetText.substring(0, currentText.length - 1)
            : targetText.substring(0, currentText.length + 1)
        );
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentTextIndex, texts, typingSpeed, deletingSpeed, delayBetween, isLoading]);

  return (
    <span className="inline-flex items-center">
      {currentText}
      <span className="ml-1 animate-pulse">|</span>
    </span>
  );
};

const HeroSection = () => {
  const { isLoading } = usePreloader();

  const roles = [
    "Software Engineer",
    "Data Engineer",
    "Backend Developer",
    "ETL Specialist",
    "Big Data Engineer"
  ];

  return (
    <section id="hero" className={cn("relative w-full h-screen overflow-hidden")}>
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 animate-gradient-xy" />

      {/* Glow effects */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="grid md:grid-cols-2 relative z-10">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 sm:pt-0 sm:pb-32 md:p-24 lg:p-40 xl:p-48"
          )}
        >
          {!isLoading && (
            <>
              <div className="space-y-4">
                {/* Greeting with icon */}
                <BlurIn delay={0.5}>
                  <div className="flex items-center gap-2 ml-3">
                    <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
                    <p className="font-thin text-lg text-slate-500 dark:text-zinc-400">
                      Hi, I&apos;m
                    </p>
                  </div>
                </BlurIn>

                {/* Name with enhanced styling */}
                <BlurIn delay={0.8}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "font-bold text-6xl ml-1 text-left bg-clip-text text-transparent",
                          "bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400",
                          "cursor-default font-display sm:text-7xl md:text-9xl",
                          "hover:scale-105 transition-transform duration-300"
                        )}
                      >
                        {config.author.split(" ").slice(0, -1).join(" ")}
                        <br className="md:block hidden" />
                        {config.author.split(" ").slice(-1)}
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black"
                    >
                      there&apos;s something waiting for you in devtools
                    </TooltipContent>
                  </Tooltip>
                </BlurIn>

                {/* Animated typing roles */}
                <BlurIn delay={1.1}>
                  <div className="ml-3 flex items-center gap-2 min-h-[40px]">
                    <div className="flex items-center gap-2 text-md sm:text-xl md:text-2xl font-medium bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                      <Code2 className="w-5 h-5 text-blue-400" />
                      <TypingAnimation texts={roles} />
                    </div>
                  </div>
                </BlurIn>

                {/* Company badge */}
                <BlurIn delay={1.3}>
                  <div className="ml-3 flex items-center gap-2">
                    <div className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 backdrop-blur-sm">
                      <p className="text-sm font-medium text-slate-600 dark:text-zinc-300">
                        @ {config.company} • {config.location}
                      </p>
                    </div>
                  </div>
                </BlurIn>

                {/* Stats Grid */}
                <BlurIn delay={1.5}>
                  <div className="grid grid-cols-2 gap-3 mt-8 ml-3">
                    <div className="px-4 py-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20 backdrop-blur-sm hover:scale-105 transition-transform">
                      <div className="text-2xl font-bold text-blue-400">
                        <AnimatedCounter end={config.stats.yearsOfExperience} suffix="+" />
                      </div>
                      <div className="text-xs text-slate-500 dark:text-zinc-400">Years Experience</div>
                    </div>
                    <div className="px-4 py-3 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 backdrop-blur-sm hover:scale-105 transition-transform">
                      <div className="text-2xl font-bold text-purple-400">
                        <AnimatedCounter end={config.stats.projectsCompleted} suffix="+" />
                      </div>
                      <div className="text-xs text-slate-500 dark:text-zinc-400">Projects Done</div>
                    </div>
                    <div className="px-4 py-3 rounded-xl bg-gradient-to-br from-pink-500/10 to-pink-500/5 border border-pink-500/20 backdrop-blur-sm hover:scale-105 transition-transform">
                      <div className="text-2xl font-bold text-pink-400">
                        <AnimatedCounter end={config.stats.dataSourcesProcessed} suffix="+" />
                      </div>
                      <div className="text-xs text-slate-500 dark:text-zinc-400">Data Sources</div>
                    </div>
                    <div className="px-4 py-3 rounded-xl bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20 backdrop-blur-sm hover:scale-105 transition-transform">
                      <div className="text-2xl font-bold text-orange-400">
                        <AnimatedCounter end={config.stats.linesOfCode} />
                      </div>
                      <div className="text-xs text-slate-500 dark:text-zinc-400">Lines of Code</div>
                    </div>
                  </div>
                </BlurIn>
              </div>

              {/* Action buttons */}
              <div className="mt-8 md:ml-2 flex flex-col gap-3">
                <Link
                  href={
                    "https://drive.google.com/file/d/1O97WCk2DrO9x6SHOqf7LvRbmHkMgGIb4/view?usp=sharing"
                  }
                  target="_blank"
                  className="flex-1"
                >
                  <BoxReveal delay={2} width="100%">
                    <Button className="flex items-center gap-2 w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 border-0 shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300">
                      <File size={24} />
                      <p>Download Resume</p>
                    </Button>
                  </BoxReveal>
                </Link>
                <div className="md:self-start flex gap-3">
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Link href={"#contact"}>
                        <Button
                          variant={"outline"}
                          className="block w-full overflow-hidden hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-300"
                        >
                          Hire Me
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>Let&apos;s build something amazing! 🚀</p>
                    </TooltipContent>
                  </Tooltip>
                  <Link href={config.social.github} target="_blank">
                    <Button variant={"outline"} className="hover:bg-blue-500/10 transition-all duration-300">
                      <SiGithub size={24} />
                    </Button>
                  </Link>
                  <Link href={config.social.linkedin} target="_blank">
                    <Button variant={"outline"} className="hover:bg-blue-500/10 transition-all duration-300">
                      <SiLinkedin size={24} />
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="grid col-span-1 items-center justify-center">
          <FloatingTechStack />
        </div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </section>
  );
};

export default HeroSection;
