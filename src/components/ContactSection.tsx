import Section from './Section';
import SocialLinks from './SocialLinks';
import { Button } from './Button';
import { useLeadForm } from '../hooks/useLeadForm';

export default function ContactSection() {
  const { message, onSubmit } = useLeadForm({ requireAllFields: true });

  return (
    <Section id="contact" variant="plain" className="px-[6vw] py-[60px]">
      <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2 data-reveal className="text-[1.6rem]">
            Let&apos;s connect.
          </h2>
          <form noValidate onSubmit={onSubmit} className="mt-6 max-w-[520px]">
            <input name="name" placeholder="Name" aria-label="Name" />
            <input name="email" type="email" placeholder="Email" aria-label="Email" />
            <textarea name="message" rows={3} placeholder="Message" aria-label="Message" />
            <Button type="submit" className="mt-[6px]">
              Submit
            </Button>
            <div role="status" className="min-h-[1.4em] text-[.9rem] text-accent">
              {message}
            </div>
          </form>
        </div>

        <SocialLinks />
      </div>
    </Section>
  );
}
