"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface AnimatedBioProps {
  bio: string;
  status?: string;
}

export default function AnimatedBio({ bio, status }: AnimatedBioProps) {
  const [displayedBio, setDisplayedBio] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let index = 0;
    setDisplayedBio("");
    setIsDone(false);

    const interval = setInterval(() => {
      if (index < bio.length) {
        setDisplayedBio(bio.slice(0, index + 1));
        index++;
      } else {
        setIsDone(true); // Marks typing as complete
        clearInterval(interval);
      }
    }, 14);

    return () => clearInterval(interval);
  }, [bio]);

  return (
    <div className="text-sm font-mono text-muted-foreground leading-relaxed flex flex-col gap-3">

      <p>
        <span>{displayedBio}</span>
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
          className="inline-block w-2 h-4.5 bg-mauve ml-1 translate-y-0.5 align-middle"
        />
      </p>

      {status && isDone && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-foreground/80"
        >
          Currently{" "}
          {status.toLowerCase().startsWith("exploring") ||
          status.toLowerCase().startsWith("learning")
            ? status
            : `exploring ${status}`}
        </motion.p>
      )}
    </div>
  );
}