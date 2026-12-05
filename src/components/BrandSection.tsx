import Section from './Section';

const FEATURES = [
  {
    icon: '◆',
    title: 'PREMIUM MATERIALS',
    text: 'Carefully selected materials and detailed craftsmanship.',
  },
  {
    icon: '⚙',
    title: 'MODERN DESIGN',
    text: 'A unique combination of contemporary style and futuristic design.',
  },
  {
    icon: '✦',
    title: 'EVERYDAY COMFORT',
    text: 'Designed for movement, comfort and confidence.',
  },
] as const;

export default function BrandSection() {
  return (
    <Section id="brand" video={{ src: '/videos/video-02-brand.mp4' }} shade="right">
      <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-[.8fr_1.3fr]">
        <div className="hidden md:block" />
        <div>
          <h2 data-reveal className="text-band">
            Designed for
            <br />
            <span className="text-accent">every move.</span>
          </h2>
          <p data-reveal className="mt-[.8rem] max-w-[480px] text-[.9rem]">
            At SOLEVERSE, we combine modern design, innovation and comfort to create footwear that
            makes every step unforgettable.
          </p>
          <div className="mt-[1.4rem] grid grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                data-reveal
                className="border-l border-[#FF6A0088] px-[14px] text-center text-[.8rem] first:border-0"
              >
                <span className="mb-[6px] block text-[1.7rem] text-accent">{f.icon}</span>
                <b className="mb-1 block text-[.8rem]">{f.title}</b>
                <p className="text-[.72rem]">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
