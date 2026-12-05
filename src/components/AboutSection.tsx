import Section from './Section';

export default function AboutSection() {
  return (
    <Section id="about" variant="plain" className="px-[6vw] py-[90px]">
      <div className="grid w-full items-center gap-8">
        <div>
          <h2 data-reveal className="text-band">
            More than footwear.
            <br />
            <span className="text-accent">It&apos;s a lifestyle.</span>
          </h2>
          <p data-reveal className="mt-[.8rem] max-w-[560px]">
            SOLEVERSE represents the perfect combination of design, innovation and comfort. Our vision
            is to create footwear that inspires confidence and makes every step unforgettable.
          </p>
        </div>
      </div>
    </Section>
  );
}
