import RegisterButton from "@/components/ui/RegisterButton";
import { cta } from "@/lib/content";
import { registrationStatusOf } from "@/lib/live-stats";
import { loadStats } from "@/lib/stats";
import Availability from "./Availability";

export default async function Cta() {
  const stats = await loadStats();
  const closed = registrationStatusOf(stats) === "closed";

  return (
    <section
      id="cta"
      aria-labelledby="cta-title"
      className="classic-sky border-t border-base py-20 text-center md:py-28"
    >
      <div className="mx-auto flex max-w-site flex-col items-center px-4 sm:px-6">
        <h2
          id="cta-title"
          className="text-4xl font-bold tracking-tight text-balance md:text-6xl"
        >
          {cta.title}
        </h2>
        <p className="mt-5 max-w-xl text-lg text-lo">
          {closed ? cta.closedDescription : cta.description}
        </p>
        <div className="mt-9">
          <RegisterButton size="lg">{cta.button}</RegisterButton>
        </div>
        {!closed && <Availability {...stats} />}
      </div>
    </section>
  );
}
