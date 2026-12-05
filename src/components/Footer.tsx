import BackgroundVideo from './BackgroundVideo';
import Shade from './Shade';
import { Button } from './Button';
import { useLeadForm } from '../hooks/useLeadForm';

interface LinkGroup {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}

const LINK_GROUPS: LinkGroup[] = [
  {
    title: 'LINKS',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Technology', href: '#technology' },
      { label: 'Collection', href: '#collection' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'CUSTOMER SUPPORT',
    links: [
      { label: 'Shipping Information', href: '#contact' },
      { label: 'Returns', href: '#contact' },
      { label: 'Privacy Policy', href: '#contact' },
      { label: 'Terms and Conditions', href: '#contact' },
    ],
  },
  {
    title: 'SOCIAL',
    links: [
      { label: 'Instagram', href: '#', external: true },
      { label: 'Facebook', href: '#', external: true },
      { label: 'YouTube', href: '#', external: true },
      { label: 'Pinterest', href: '#', external: true },
    ],
  },
];

export default function Footer() {
  const { message, onSubmit } = useLeadForm();

  return (
    <footer id="footer" className="relative overflow-hidden px-[6vw] pb-6 pt-20">
      <BackgroundVideo src="/videos/video-06-footer.mp4" fade="top" />
      <Shade variant="footer" />

      <h2 data-reveal className="text-foot">
        Make every step <span className="text-accent">count.</span>
      </h2>
      <p className="mt-[.8rem] max-w-[520px] text-[#ccc]">
        Step into a world of innovation, style and confidence. Discover your next favorite pair with
        SOLEVERSE.
      </p>

      <div className="my-12 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-8">
        {LINK_GROUPS.map((group) => (
          <div key={group.title}>
            <h4 className="mb-[10px] text-[.8rem] text-accent">{group.title}</h4>
            {group.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                rel={link.external ? 'noopener' : undefined}
                className="my-2 block text-[.9rem] text-[#ddd] no-underline hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        ))}

        <div>
          <h4 className="mb-[10px] text-[.8rem] text-accent">NEWSLETTER</h4>
          <form noValidate onSubmit={onSubmit} className="mt-6 max-w-[520px]">
            <input name="email" type="email" placeholder="Email" aria-label="Footer newsletter email" />
            <Button type="submit" className="mt-[6px]">
              Subscribe
            </Button>
            <div role="status" className="min-h-[1.4em] text-[.9rem] text-accent">
              {message}
            </div>
          </form>
        </div>
      </div>

      <p className="text-[.8rem] text-[#bbb]">© 2026 SOLEVERSE. All Rights Reserved.</p>
    </footer>
  );
}
