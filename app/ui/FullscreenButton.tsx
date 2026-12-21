"use client";
import { useEffect, useState } from "react";

export default function FullscreenButton() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        // Targets the root <html> element so the entire page goes fullscreen
        await document.documentElement.requestFullscreen();
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error("Failed to toggle fullscreen:", err);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleFullscreen}
      className="px-4 py-2 font-medium text-white bg-black rounded-md hover:bg-neutral-800 transition"
    >
      {isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
    </button>
  );
}
