import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';

const stylists = [
  { name: 'Ava', role: 'Lead Stylist', bio: 'Specializes in silk press & color.', img: '/images/stylist-1.jpg' },
  { name: 'Maya', role: 'MUA', bio: 'Soft glam with long-wear finish.', img: '/images/stylist-2.jpg' },
  { name: 'Zoe', role: 'Nail Tech', bio: 'Precision shaping and hand-painted art.', img: '/images/stylist-3.jpg' },
];

export default function StylistsPage() {
  return (
    <>
      <NavBar />
      <main className="container-max py-14">
        <h1 className="text-3xl font-bold">Meet the Team</h1>
        <p className="text-white/70 mt-2">You're in talented hands.</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {stylists.map((s) => (
            <div key={s.name} className="card overflow-hidden">
              <img src={s.img} alt={s.name} className="h-56 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-semibold">{s.name}</h3>
                <p className="text-sm text-white/70">{s.role}</p>
                <p className="mt-2 text-white/80 text-sm">{s.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
