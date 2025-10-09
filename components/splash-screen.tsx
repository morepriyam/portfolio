"use client";
import { useState, useEffect } from "react";

export function SplashScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide splash screen when page is fully loaded
    const handleLoad = () => {
      setIsLoading(false);
    };

    // Check if already loaded
    if (document.readyState === "complete") {
      setIsLoading(false);
      return;
    }

    // Listen for load event
    window.addEventListener("load", handleLoad);

    // Also hide after DOM is ready (faster than full load)
    if (document.readyState === "interactive") {
      setTimeout(() => setIsLoading(false), 100);
    }

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <div className="text-center">
          <h1 className="font-serif text-2xl font-normal text-foreground mb-2">
            Priyam More
          </h1>
          <p className="text-sm text-muted-foreground">Software Engineer</p>
        </div>
      </div>
    </div>
  );
}
