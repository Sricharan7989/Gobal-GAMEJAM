import AssetCredits from "@/components/ui/AssetCredits";
import { about } from "@/lib/content";

// The heading is the dialog's title.
export default function AboutPanel() {
  return (
    <>
      {about.paragraphs.map((paragraph) => (
        <p key={paragraph} className="mb-4 leading-relaxed text-lo">
          {paragraph}
        </p>
      ))}
      <ul className="mt-6 space-y-3">
        {about.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <span
              aria-hidden="true"
              className="mt-2 size-2 shrink-0 bg-accent"
            />
            {bullet}
          </li>
        ))}
      </ul>
      <div className="mt-8 border-t border-base pt-4 text-xs">
        <AssetCredits />
      </div>
    </>
  );
}
