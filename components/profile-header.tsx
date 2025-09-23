"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState, useEffect } from "react";

const roles = ["Frontend Developer", "Full Stack Developer", "UI Developer"];

export function ProfileHeader() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentDateTime, setCurrentDateTime] = useState<Date | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Set the initial time once mounted on client
    setCurrentDateTime(new Date());

    const timeInterval = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000); // Update every second

    return () => {
      clearInterval(timeInterval);
    };
  }, []);

  useEffect(() => {
    const roleInterval = setInterval(() => {
      setIsVisible(false);

      setTimeout(() => {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        setIsVisible(true);
      }, 300);
    }, 4000);

    return () => clearInterval(roleInterval);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: true,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Profile Info */}
      <div className="flex items-start gap-3 md:gap-4">
        <Avatar className="w-12 h-12 md:w-16 md:h-16">
          <AvatarImage src="/Batman.jpeg" alt="Profile" />
          <AvatarFallback className="bg-muted text-muted-foreground text-base md:text-lg font-semibold">
            N
          </AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <div className="flex items-center gap-2 md:gap-3 mb-1">
            <h1 className="text-xl md:text-2xl font-bold text-foreground">
              Nitin Sharma
            </h1>
          </div>
          <p className="text-muted-foreground text-xs md:text-sm">
            @ignitinsharma
          </p>
        </div>
      </div>

      {/* About Section */}
      <div>
        <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4">
          I craft fast, scalable, and user-friendly web applications with modern
          JavaScript frameworks — combining React on the frontend with robust
          server-side solutions using Node.js.
        </p>

        <div className="text-lg md:text-xl font-semibold text-foreground">
          Hey, 👋 I'm a{" "}
          <span
            className={`font-bold transition-opacity duration-600 ease-in-out ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
            style={{ color: "#4ade80" }}
          >
            {roles[currentRoleIndex]}
          </span>
        </div>
      </div>

      <div className="space-y-3 md:space-y-4">
        <div className="flex items-center justify-between">
          {/* Date and Time on the left */}
          <div className="flex flex-col space-y-1">
            <div className="text-sm md:text-base font-medium text-foreground transition-all duration-300 ease-in-out">
              {currentDateTime ? formatDate(currentDateTime) : ""}
            </div>
            <div className="text-xs md:text-sm text-muted-foreground font-mono transition-all duration-300 ease-in-out">
              {currentDateTime ? formatTime(currentDateTime) : ""}
            </div>
          </div>

          {/* Available for work on the right */}
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full animate-pulse transition-all duration-500 ease-in-out"
              style={{ backgroundColor: "#4ade80" }}
            ></div>
            <span className="text-xs md:text-sm text-foreground transition-all duration-300 ease-in-out">
              Available for work
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
