import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';

const images = [
  '/images/gallery-1.jpg',
  '/images/gallery-2.jpg',
  '/images/gallery-3.jpg',
  '/images/gallery-4.jpg',
  '/images/gallery-5.jpg',
  '/images/gallery-6.jpg',
];

export default function GalleryPage() {
  return (
    <>
      <NavBar />
      <main className="container-max py-14">
        <h1 className="text-3xl font-bold">Gallery</h1>
        <p className="text-white/70 mt-2">Fresh sets and signature looks.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {images.map((src) => (
            <div key={src} className="card overflow-hidden">
              <img src={src} alt="Blinks work" className="h-60 w-full object-cover" />
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
