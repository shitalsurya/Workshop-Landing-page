import { useState, useEffect } from "react";
import { Button } from "./ui/button";

export function UrgencyBar() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 shadow-md backdrop-blur-md bg-opacity-90">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-white">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center bg-white/20 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            🚀 FREE LIVE WORKSHOP
          </div>
          <span className="text-sm sm:text-base font-medium opacity-90 hidden md:inline-block">Limited Seats</span>
          <span className="text-sm sm:text-base font-medium">Live App Build in 20 Minutes</span>
        </div>
        <Button variant="secondary" size="sm" className="w-full sm:w-auto font-semibold bg-white text-indigo-700 hover:bg-gray-100 hover:text-indigo-800 transition-colors">
          Register Free
        </Button>
      </div>
    </div>
  );
}
