"use client"

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AnimatedBio() {
    const text = "Full stack developer building thoughtful software and technical systems. Obsessed with clean architecture, fast interfaces, and developer tooling.";
    
    const [displayedText, setDisplayedText] = useState("")

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            if (index < text.length) {
                setDisplayedText(text.slice(0, index+1));
                index++;
            } else {
                clearInterval(interval);
            }

            return () => clearInterval(interval);
        }, 18) //18ms per character
    }, [text]);

    return (
        <div className="font-mono text-muted-foreground leading-relaxed flex flex-col gap-4">
            <p>
                {displayedText}
                <motion.span 
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="text-base leading-8 inline-block w-2 h-4 bg-mauve ml-1 translate-y-0.5"
                />
            </p>

            <p className="mb-8">
                Currently exploring DevOps, Artificial Intelligence and Distributed Systems.
            </p>
        </div>
    )
}