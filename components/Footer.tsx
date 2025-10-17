export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="container-max py-10 text-sm text-white/60">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Blinks Salon. All rights reserved.</p>
          <p className="text-white/40">Open Tue–Sun • 10am–8pm • +1 (555) 123‑4567</p>
        </div>
      </div>
    </footer>
  );
}
