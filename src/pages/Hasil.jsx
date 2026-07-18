import hari1 from '../assets/hari 1.png';
import hari2 from '../assets/hari 2.png';
import hari3a from '../assets/hari 3(1).png';
import hari3b from '../assets/hari 3(2).png';
import hari4 from '../assets/hari 4.png';

const hariList = [
  {
    title: 'Hari 1',
    subtitle: 'Berlatih React dan JavaScript',
    description: 'Pada hari 1 saya belajar membuat web Todo List dengan React dan JavaScript, lalu mengunggahnya ke GitHub.',
    images: [hari1],
  },
  {
    title: 'Hari 2',
    subtitle: 'Berlatih Supabase dan Vercel',
    description: 'Pada hari 2 saya belajar fitur Supabase seperti Authentication, Storage, dan Database, serta deploy web menggunakan Vercel.',
    images: [hari2],
  },
  {
    title: 'Hari 3',
    subtitle: 'Membuat portofolio dan model 3D',
    description: 'Pada hari 3 saya berlatih membuat portofolio dengan Antigravity dan membuat objek 3D bangunan KOPDES di Tinkercad.',
    images: [hari3a, hari3b],
  },
  {
    title: 'Hari 4',
    subtitle: 'Belajar IoT dan monitoring sensor',
    description: 'Pada hari 4 saya belajar IoT dengan sensor DHT22, ESP32, Firebase, dan LCD 2x16 untuk monitoring suhu lingkungan.',
    images: [hari4],
  },
];

export default function Hasil() {
  return (
    <section className="page-section hasil-page">
      <div className="page-header hasil-header">
        <div>
          <p className="page-eyebrow">Hasil Kegiatan</p>
          <h1>Dokumentasi kegiatan selama 4 hari</h1>
          <p>Berikut adalah hasil pelatihan Pra-PKL dari CV Enuma Teknologi.</p>
        </div>
        <div className="header-badge">4 Hari • 4 Dokumentasi</div>
      </div>

      <div className="hasil-grid">
        {hariList.map((hari) => (
          <article key={hari.title} className="content-card hasil-card">
            <div className="card-media">
              {hari.images && hari.images.length > 0 ? (
                <div className={hari.images.length > 1 ? 'card-media-grid' : 'card-media-single'}>
                  {hari.images.map((image, index) => (
                    <img key={`${hari.title}-${index}`} src={image} alt={`${hari.title} ${index + 1}`} className="card-image-file" />
                  ))}
                </div>
              ) : (
                <div className="card-placeholder">
                  <span>{hari.title}</span>
                  <small>Tambah gambar di sini</small>
                </div>
              )}
            </div>

            <div className="card-body">
              <div className="card-topline">
                <span className="card-pill">{hari.title}</span>
              </div>
              <h2>{hari.subtitle}</h2>
              <p>{hari.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}