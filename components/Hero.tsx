import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-max py-24 md:py-32">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs uppercase tracking-wider text-white/80">
              Blinks Salon • Since 2014
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Glow that turns heads.
            </h1>
            <p className="mt-4 text-white/80 max-w-prose">
              Premium hair, nails, lashes, and makeup—from everyday chic to runway-ready. Book the look that makes you feel unstoppable.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/booking" className="btn-primary">Book an Appointment</Link>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/0 px-6 py-3 font-semibold text-white/80 transition hover:bg-white/10">
                View Services
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 -z-10 rounded-full bg-brand-pink/30 blur-3xl"></div>
            <div className="card p-2">
              <img src="/images/hero.jpg" alt="Blinks Salon" className="rounded-xl object-cover w-full h-[340px] md:h-[460px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
