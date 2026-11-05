import Link from "next/link"
import ThemeToggle from "./theme-toggle"
import Image from "next/image"

export default function Navbar() {
  return (
    <aside className={`
        border-border
        flex flex-row items-center justify-between px-6 py-4 border-b
        md:flex-col md:justify-between md:items-start md:sticky md:top-0
        md:h-screen md:w-64 md:shrink-0 md:px-6 md:py-10 md:border-r md:border-b-0
    `}>

  {/* This div groups logo + links as ONE child */}
  <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
    <Image 
        src="/avatar.jpg"
        alt="Lunar"
        priority
        width={64}
        height={64}
        className="rounded-full md:w-16 md:h-16 object-cover"
    />
    <Link href="/" className="font-mono text-lg font-semibold text-foreground transition-colors">
      <span style={{ color: "var(--cat-green)" }}>~/Bhushan.</span>
    </Link>

    <nav className="hidden md:flex flex-col gap-3">
      <Link href="/projects"  className="font-mono text-base text-muted-foreground hover:text-foreground transition-colors">/projects</Link>
      <Link href="/blogs"  className="font-mono text-base text-muted-foreground hover:text-foreground transition-colors">/blogs</Link>
      <Link href="/about" className="font-mono text-base text-muted-foreground hover:text-foreground transition-colors">/me</Link>
    </nav>

  </div>

  {/* Mobile nav */}
  <nav className="flex md:hidden items-center gap-5">
    <Link href="/projects"  className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">/projects</Link>
    <Link href="/blogs"  className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">/blogs</Link>
    <Link href="/about" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">/me</Link>
  </nav>

  {/* BOTTOM */}
  <div className="border-t-2 py-2 hidden md:flex flex-col gap-3">

    <ThemeToggle />

    {/* Social links side by side */}
    <div className="flex flex-row gap-4">
        <a
            href="https://github.com/im-lunar"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors underline"
        >
            github↗
        </a>
        <a
            href="https://x.com/iambhushansingh"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors underline"
        >
            x↗
        </a>
        <a
            href="https://www.linkedin.com/in/bhushansingh-tomar-346aa2324/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors underline"
        >
            linkedin↗
        </a>
  </div>
    <span className="font-mono text-sm text-muted-foreground">© 2026 @im-lunar</span> 
</div>

</aside>
  )
}