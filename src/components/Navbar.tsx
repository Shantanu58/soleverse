import { useState } from 'react';
import clsx from 'clsx';
import { useNavScroll } from '../hooks/useNavScroll';
import { useShop } from '../context/ShopContext';
import { iconButtonClass } from './Button';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#technology', label: 'Technology' },
  { href: '#collection', label: 'Collection' },
  { href: '#contact', label: 'Contact' },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrolled, hidden } = useNavScroll(menuOpen);
  const { totalQty, openCart } = useShop();

  return (
    <nav
      className={clsx(
        'fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[5vw] py-4 backdrop-blur-[14px] transition duration-300',
        scrolled ? 'bg-[rgba(5,5,5,.92)] shadow-[0_4px_30px_#000]' : 'bg-[rgba(10,10,10,.35)]',
        hidden && '-translate-y-[110%]',
      )}
    >
      <a
        href="#home"
        className="flex items-center gap-[10px] font-display text-[1.25rem] font-extrabold italic uppercase tracking-[.01em] text-white no-underline"
      >
        <svg width="32" height="28" viewBox="0 0 30 26" aria-hidden="true">
          <path d="M4 2h22l-6 8H10l-2 3h16l-5 11H2l6-8h10l2-3H4z" fill="#FF6A00" />
        </svg>
        SOLEVERSE
      </a>

      <div
        onClick={() => setMenuOpen(false)}
        className={clsx(
          menuOpen
            ? 'absolute inset-x-0 top-full flex flex-col gap-8 bg-[#050505f5] px-[6vw] py-5 md:static md:flex-row md:bg-transparent md:p-0'
            : 'hidden md:flex',
          'md:gap-8',
        )}
      >
        {NAV_LINKS.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            className={clsx(
              'text-[.9rem] text-white no-underline transition duration-200 hover:text-accent hover:opacity-100',
              // "Home" is always the highlighted item, as in the original.
              i === 0 ? 'border-b-2 border-accent pb-[6px] opacity-100' : 'opacity-80',
            )}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Search"
          className={iconButtonClass}
          onClick={() =>
            document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })
          }
        >
          ⚲
        </button>
        <button type="button" aria-label="Cart" className={iconButtonClass} onClick={openCart}>
          🛍
          <span className="absolute right-0 top-[2px] grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent text-[.7rem] font-bold text-black">
            {totalQty}
          </span>
        </button>
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          className={clsx(iconButtonClass, 'md:hidden')}
          onClick={() => setMenuOpen((o) => !o)}
        >
          ☰
        </button>
      </div>
    </nav>
  );
}
