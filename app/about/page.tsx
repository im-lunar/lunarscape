export const metadata = {
  title: "About",
  description: "A little about me and what I do.",
};

export default function AboutPage() {
  return (
    <main className="max-w-3xl px-0 py-10 md:py-20 font-mono">
      <header className="mb-12">

        <h1 className="text-2xl font-bold tracking-tight">
          A little about me.
        </h1>
      </header>

      <div className="space-y-8 text-muted-foreground leading-8">
        <section>
          <h2 className="mb-3 text-lg font-semibold text-foreground">
            Who I am
          </h2>

          <p className="text-md">
            I'm a final year engineering student studying CS and developer
            interested in building software that solves
            meaningful problems.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-semibold text-foreground">
            What I work with
          </h2>

          <p className="text-md">
            I work with TypeScript, MERN,
            Next.js, Python and C++.
            I'm particularly interested in backend
            engineering, system design, and software architecture.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-semibold text-foreground">
            Beyond code
          </h2>

          <p className="text-md">
            I'm interested in technology, reading books, listening to music,
            and understanding how the world works.
            I enjoy learning, experimenting, and questioning
            things.
          </p>
        </section>
      </div>
    </main>
  );
}
