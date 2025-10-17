import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';

export default function ContactPage() {
  return (
    <>
      <NavBar />
      <main className="container-max py-14">
        <h1 className="text-3xl font-bold">Contact</h1>
        <p className="text-white/70 mt-2">Questions, collabs, or bridal? We got you.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <form className="card p-6 space-y-4" action="https://formspree.io/f/mwkgrrve" method="POST">
            <input className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3" placeholder="Name" name="name" required />
            <input type="email" className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3" placeholder="Email" name="email" required />
            <textarea className="min-h-32 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3" placeholder="How can we help?" name="message" required />
            <button className="btn-primary" type="submit">Send</button>
          </form>

          <div className="card p-6">
            <h2 className="text-xl font-semibold">Visit</h2>
            <p className="text-white/70 mt-2">123 Glow Ave, Suite 9, City, ST</p>
            <p className="text-white/70">Tue–Sun • 10am–8pm</p>
            <div className="mt-4">
              <a className="btn-primary" href="https://maps.google.com?q=salon" target="_blank">Directions</a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
