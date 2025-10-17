"use client";
import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';
import { useMemo, useState } from 'react';

const services = [
  { id: 'silk-press', name: 'Silk Press', duration: 90, price: 85 },
  { id: 'braids', name: 'Knotless Braids', duration: 240, price: 220 },
  { id: 'gel-mani', name: 'Gel Manicure', duration: 60, price: 55 },
  { id: 'classic-lash', name: 'Classic Lashes', duration: 120, price: 110 },
];

export default function BookingPage() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(services[0].id);
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>('');

  const selected = useMemo(() => services.find(s => s.id === selectedServiceId)!, [selectedServiceId]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = { service: selected.name, date, time, price: selected.price };
    const subject = encodeURIComponent(`Blinks Booking • ${selected.name}`);
    const body = encodeURIComponent(`Service: ${selected.name}\nDate: ${date}\nTime: ${time}\nQuoted: $${selected.price}`);
    window.location.href = `mailto:book@blinkssalon.com?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <NavBar />
      <main className="container-max py-14">
        <h1 className="text-3xl font-bold">Book an Appointment</h1>
        <p className="text-white/70 mt-2">Quick request. We confirm via email or SMS.</p>

        <form onSubmit={submit} className="mt-8 card p-6 grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm text-white/70">Service</label>
            <select
              className="mt-2 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3"
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
            >
              {services.map(s => (
                <option key={s.id} value={s.id}>{s.name} — ${s.price}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-white/70">Date</label>
            <input type="date" className="mt-2 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3" value={date} onChange={e => setDate(e.target.value)} required />
          </div>

          <div>
            <label className="block text-sm text-white/70">Time</label>
            <input type="time" className="mt-2 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3" value={time} onChange={e => setTime(e.target.value)} required />
          </div>

          <div className="self-end">
            <button className="btn-primary w-full" type="submit">Request Booking</button>
            <p className="text-white/60 text-sm mt-2">No payment required. We will confirm availability.</p>
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}
