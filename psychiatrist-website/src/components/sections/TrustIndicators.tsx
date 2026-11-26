import { trustPrinciples } from "@/data/content";
import { Icon } from "@/components/ui/Icon";

/** "03 Trust Principles" — 4-up desktop, stacked list tablet, 2×2 mobile. */
export function TrustIndicators() {
  return (
    <section aria-label="Our principles" className="bg-canvas">
      <div className="container-site">
        <ul
          data-reveal
          className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-card border border-line bg-surface p-5 md:grid-cols-1 md:gap-6 md:rounded-card-md md:p-8 xl:grid-cols-4 xl:gap-8"
        >
          {trustPrinciples.map((p) => (
            <li key={p.title} className="flex flex-col gap-3 md:max-w-[304px] md:flex-row md:gap-4 xl:max-w-none">
              <span className="flex h-6 w-full shrink-0 items-center justify-center rounded-full bg-indigo-subtle md:size-12">
                <Icon src={p.icon} size={24} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="t-body-strong text-ink">{p.title}</span>
                <span className="t-small text-secondary">
                  <span className="md:hidden">{p.bodyMobile}</span>
                  <span className="hidden md:inline">{p.body}</span>
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
