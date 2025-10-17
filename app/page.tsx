import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <NavBar />
      <Hero />
      <main>
        <section className="container-max grid gap-6 md:grid-cols-3 mt-8">
          {[{
            title: 'Hair', desc: 'Cuts, color, silk press, protective styles.', href: '/services#hair'
          },{
            title: 'Nails', desc: 'Gel, acrylic, designs that sparkle.', href: '/services#nails'
          },{
            title: 'Lashes & Makeup', desc: 'Classic to mega volume, glam MUAs.', href: '/services#beauty'
          }].map((c) => (
            <a key={c.title} href={c.href} className="card p-6 hover:shadow-glow transition">
              <h3 className="font-semibold text-lg">{c.title}</h3>
              <p className="text-white/70 mt-1">{c.desc}</p>
            </a>
          ))}
        </section>

        <section className="container-max mt-20">
          <div className="card p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold">Why Blinks?</h2>
            <ul className="mt-4 grid gap-4 md:grid-cols-3 text-white/80">
              <li>Certified stylists and MUAs</li>
              <li>Premium, cruelty‑free products</li>
              <li>Easy online scheduling</li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
