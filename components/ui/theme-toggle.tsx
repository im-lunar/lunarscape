"use client"

import { Moon, Sun } from "lucide-react"
import { useState, useEffect } from "react"

export default function ThemeToggle() {
    const [theme, setTheme] = useState<"dark" | "light">("dark")

    useEffect(() => {
        const isDark = document.documentElement.classList.contains("dark")
        setTheme(isDark ? "dark" : "light")
    }, [])

    const toggle = async (e: React.MouseEvent) => {
        const next = theme === "dark" ? "light" : "dark"

        document.documentElement.style.setProperty("--vt-x", `${e.clientX}px`)
        document.documentElement.style.setProperty("--vt-y", `${e.clientY}px`)

        if (!document.startViewTransition) {
            document.documentElement.classList.toggle("dark")
            setTheme(next)
            return
        }

        const transition = document.startViewTransition(() => {
            document.documentElement.classList.toggle("dark")
        })

        await transition.ready
        setTheme(next)
    }

    return (
        <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
            {theme === "dark" 
            ? <><Sun size={14} /> light</>
            : <><Moon size={14} /> dark</>
            }
        </button>
    )
}