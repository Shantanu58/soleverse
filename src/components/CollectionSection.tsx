import Section from './Section';

export default function CollectionSection() {
  return (
    <Section id="collection" variant="tall" video={{ src: '/videos/video-04-collection.mp4' }} shade="left">
      <div className="grid w-full grid-cols-1 items-center gap-8">
        <div>
          <h2 data-reveal className="text-band">
            Find your
            <br />
            <span className="text-accent">perfect step.</span>
          </h2>
          <p data-reveal className="mt-[.8rem]">
            Explore the SOLEVERSE collection and discover your signature style.
          </p>
        </div>
      </div>
    </Section>
  );
}