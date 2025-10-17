import Link from 'next/link';

const nav = [
  { href: '/services', label: 'Services' },
  { href: '/stylists', label: 'Stylists' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-brand-dark/70 border-b border-white/10">
      <div className="container-max flex h-16 items-center justify-between">
        <Link href="/" className="font-black tracking-wider text-white text-lg">
          BLINKS
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
          {nav.map(item => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/booking" className="btn-primary">Book</Link>
        </div>
      </div>
    </header>
  );
}
