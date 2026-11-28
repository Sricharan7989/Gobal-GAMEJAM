const sections = [
  "home",
  "about",
  "tracks",
  "timeline",
  "prizes",
  "sponsors",
  "faq",
  "cta",
];

export default function Home() {
  return (
    <main>
      {sections.map((id) => (
        <section
          key={id}
          id={id}
          className="flex min-h-screen flex-col items-center justify-center gap-6 border-b border-base px-6"
        >
          <h2 className="text-4xl font-bold text-hi">{id}</h2>
          <p className="text-lo">Placeholder section</p>
          {/* Temporary: only here to verify anchor jumps until the nav exists. */}
          {id === "home" && (
            <a href="#tracks" className="rounded-sm text-accent underline">
              Jump to #tracks
            </a>
          )}
        </section>
      ))}
    </main>
  );
}
