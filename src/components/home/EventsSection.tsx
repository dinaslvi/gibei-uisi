import Image from 'next/image';

const documentations = [
  {
    src: '/images/hero-community-v3.png',
    alt: 'Dokumentasi kegiatan komunitas GIBEI',
  },
  {
    src: '/images/hero-learning-v2.png',
    alt: 'Dokumentasi pembelajaran literasi pasar modal GIBEI',
  },
];

export function EventsSection() {
  return (
    <section
      className="section section-tinted"
      id="kegiatan"
      aria-labelledby="events-title"
      tabIndex={-1}
    >
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Dokumentasi</p>
          <h2 id="events-title">Foto &amp; Dokumentasi Kegiatan GIBEI</h2>
          <p>
            Arsip visual momen pembelajaran, pelatihan, dan kolaborasi anggota GIBEI.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {documentations.map(({ src, alt }) => (
            <figure key={src} className="m-0 overflow-hidden rounded-2xl border border-[#e7edf4] bg-white">
              <div className="relative aspect-[4/3] w-full bg-[#f8fafc]">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
