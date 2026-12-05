import Section from './Section';

const TECH_LABELS = [
  'Lightweight Construction',
  'Responsive Cushioning',
  'Breathable Materials',
  'Durable Outsole',
] as const;

export default function TechSection() {
  return (
    <Section id="technology" video={{ src: '/videos/video-03-technology.mp4' }} shade="left">
      <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-[1fr_1.1fr_1fr]">
        <div>
          <h2 data-reveal className="text-band">
            Engineered
            <br />
            to <span className="text-accent">perform.</span>
          </h2>
          <p data-reveal className="mt-[.8rem] max-w-[340px]">
            Every detail has a purpose. Explore the technology behind the design.
          </p>
        </div>

        <div className="hidden md:block" />

        <div data-labels className="mt-4 md:mt-0">
          {TECH_LABELS.map((label) => (
            <div key={label} data-label className="my-4 flex items-center gap-2 text-[.95rem]">
              <span
                aria-hidden
                className="h-px shrink-0 basis-[clamp(50px,10vw,170px)] bg-[linear-gradient(90deg,transparent,#FF6A00)]"
              />
              <span
                aria-hidden
                className="h-3 w-3 shrink-0 rounded-full border-2 border-accent"
              />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
