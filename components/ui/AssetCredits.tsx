import { assetCredits } from "@/lib/content";

const linkClass = "rounded-sm underline underline-offset-2 hover:text-hi";

// New tab, so following a credit never tears down the island.
function CreditLink({ label, url }: { label: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {label}
    </a>
  );
}

export default function AssetCredits() {
  return (
    <p className="leading-relaxed text-lo">
      {assetCredits.heading}:{" "}
      {assetCredits.entries.map(({ works, author, url, licence }, index) => (
        <span key={works}>
          {index > 0 && "; "}
          {works} by <CreditLink label={author} url={url} />
          {licence && (
            <>
              {" "}
              (<CreditLink {...licence} />)
            </>
          )}
        </span>
      ))}
      .
    </p>
  );
}
