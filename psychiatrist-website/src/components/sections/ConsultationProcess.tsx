import { Fragment } from "react";
import Image from "next/image";
import { steps } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/reveal";

const alts = [
  "Illustration of a phone showing three care options",
  "Illustration of a calendar with a selected date and a clock",
  "Illustration of a healthcare professional and a patient in conversation",
];

function Connector() {
  return (
    <li aria-hidden="true" className="flex h-8 shrink-0 items-center justify-center overflow-hidden xl:h-6 xl:w-12">
      <Image
        src="/illustrations/connector.svg"
        alt=""
        width={48}
        height={24}
        unoptimized
        className="h-6 w-12 max-w-none rotate-90 xl:rotate-0"
      />
    </li>
  );
}

/** "07 How It Works" — 3 steps joined by a dotted connector (ordered list). */
export function ConsultationProcess() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-16 bg-canvas section-y">
      <div className="container-site flex flex-col gap-6 md:gap-12">
        <SectionHeading
          id="how-heading"
          align="center"
          eyebrow="Simple steps to professional care"
          heading="Getting Started Is Simple."
          className="md:mx-auto md:w-full md:max-w-[760px]"
        />
        <ol className="flex flex-col xl:flex-row xl:items-center">
          {steps.map((s, i) => (
            <Fragment key={s.step}>
              {i > 0 && <Connector />}
              <li
                {...reveal(i, 120)}
                className="flex min-w-0 flex-1 flex-col items-start gap-5 rounded-card-md border border-line bg-surface p-8 transition-[translate,box-shadow] duration-300 ease-(--ease-calm) hover:-translate-y-1 hover:shadow-(--shadow-card-hover)"
              >
                <span className="flex h-[180px] w-full items-center justify-center overflow-hidden rounded-card-sm bg-canvas">
                  <Image
                    src={s.illustration}
                    alt={alts[i]}
                    width={200}
                    height={160}
                    unoptimized
                    className="h-[160px] w-[200px] max-w-none"
                  />
                </span>
                <span className="rounded-full bg-indigo-subtle px-3 py-1 t-eyebrow">{s.step}</span>
                <h3 className="w-full t-card-heading text-ink">{s.title}</h3>
                <p className="w-full t-body text-secondary">{s.body}</p>
              </li>
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}
