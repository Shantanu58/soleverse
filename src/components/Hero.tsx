import Section from './Section';
import { ButtonLink } from './Button';

export default function Hero() {
  return (
    <Section
      id="home"
      variant="hero"
      video={{ src: '/videos/video-01-hero.mp4', eager: true, fade: 'bottom' }}
      shade="left"
    >
      <h1 data-reveal className="text-hero">
        Step into
        <br />
        <span className="text-accent">the future.</span>
      </h1>
      <p data-reveal className="mt-[1.2rem] max-w-[430px] text-[1.05rem] text-[#e6e6e6]">
        Experience footwear beyond ordinary. Discover a new dimension of style, innovation and comfort.
      </p>
      <div data-reveal className="mt-8 flex flex-wrap gap-4">
        <ButtonLink href="#collection">Explore Collection &rarr;</ButtonLink>
        <ButtonLink href="#brand" variant="outline">
          Discover More
        </ButtonLink>
      </div>
    </Section>
  );
}
