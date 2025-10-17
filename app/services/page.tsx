import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';

const sections = [
  {
    id: 'hair',
    title: 'Hair',
    items: [
      { name: 'Silk Press', price: 85, duration: '90m' },
      { name: 'Knotless Braids', price: 220, duration: '4h' },
      { name: 'Color + Treatment', price: 160, duration: '2h' },
    ],
  },
  {
    id: 'nails',
    title: 'Nails',
    items: [
      { name: 'Gel Manicure', price: 55, duration: '60m' },
      { name: 'Acrylic Full Set', price: 90, duration: '90m' },
      { name: 'Freestyle Nail Art', price: 30, duration: 'add-on' },
    ],
  },
  {
    id: 'beauty',
    title: 'Lashes & Makeup',
    items: [
      { name: 'Classic Set', price: 110, duration: '120m' },
      { name: 'Mega Volume', price: 180, duration: '150m' },
      { name: 'Soft Glam', price: 95, duration: '75m' },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <NavBar />
      <main className="container-max py-14">
        <h1 className="text-3xl font-bold">Services</h1>
        <p className="text-white/70 mt-2">Transparent pricing. No surprises—just glow.</p>

        <div className="mt-8 space-y-10">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="card p-6">
              <h2 className="text-2xl font-semibold">{s.title}</h2>
              <ul className="mt-4 divide-y divide-white/10">
                {s.items.map((it) => (
                  <li key={it.name} className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-medium">{it.name}</p>
                      <p className="text-white/60 text-sm">{it.duration}</p>
                    </div>
                    <span className="font-semibold">${it.price}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
