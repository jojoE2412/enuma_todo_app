import profilePhoto from '../assets/aku.jpg';

export default function About() {
  return (
    <section className="page-section about-page">
      <div className="about-hero">
        <div className="about-profile">
          <div className="profile-badge">About Me</div>
          <h1>Joshua Emmanuel</h1>
          <p>
            Saya adalah siswa kelas 12 PPLG B di SMKN 2 Surakarta yang sedang menjalani magang di CV Enuma Teknologi.
          </p>
          <img className="profile-photo" src={profilePhoto} alt="Joshua Emmanuel" />
        </div>

        <div className="about-card">
          <h2>Informasi Pribadi</h2>
          <div className="about-info-list">
            <div className="info-item">
              <span className="info-label">Nama</span>
              <span>Joshua Emmanuel</span>
            </div>
            <div className="info-item">
              <span className="info-label">Kelas</span>
              <span>12 PPLG B</span>
            </div>
            <div className="info-item">
              <span className="info-label">No Absen</span>
              <span>19</span>
            </div>
            <div className="info-item">
              <span className="info-label">Sekolah</span>
              <span>SMKN 2 Surakarta</span>
            </div>
            <div className="info-item">
              <span className="info-label">Magang</span>
              <span>CV Enuma Teknologi</span>
            </div>
            <div className="info-item">
              <span className="info-label">Periode</span>
              <span>20 Juli - 19 Desember 2026</span>
            </div>
          </div>
        </div>
      </div>

      <div className="about-summary">
        <p>
          Saya tertarik pada pengembangan web, teknologi digital, dan pembelajaran praktik nyata selama masa magang.
        </p>
      </div>
    </section>
  );
}
