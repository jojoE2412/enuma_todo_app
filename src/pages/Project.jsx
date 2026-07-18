import civicVoiceImage from '../assets/poject 1.png';
import codingCampTranscript from '../assets/[Coding Camp 2026] Final Transcript - CFS106D6Y376.pdf';

const projectList = [
  {
    title: 'CivicVoice',
    description: 'Platform untuk mengumpulkan aspirasi warga. CivicVoice menyediakan laporan warga, forum publik, voting, dan ringkasan partisipasi masyarakat.',
    image: civicVoiceImage,
    link: 'https://civicvoice-id.vercel.app/',
    linkLabel: 'Kunjungi CivicVoice',
  },
];

const programList = [
  {
    title: 'Coding Camp 2026',
    description: 'Program pelatihan Coding Camp 2026 yang didukung oleh DBS Foundation.',
    link: codingCampTranscript,
    linkLabel: 'Lihat transkrip',
  },
];

export default function Project() {
  const renderCard = (item) => (
    <article key={item.title} className="content-card mini-card">
      {item.image && (
        <div className="card-image small-placeholder">
          <img src={item.image} alt={`Tampilan ${item.title}`} className="card-image-file" />
        </div>
      )}
      <div className="card-body">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <a className="card-link" href={item.link} target="_blank" rel="noreferrer">
          {item.linkLabel} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );

  return (
    <section className="page-section project-page">
      <div className="page-header">
        <p className="page-eyebrow">Project & Program</p>
        <h1>Karya dan pengalaman belajar saya</h1>
        <p>Berikut project yang saya kembangkan dan program pelatihan yang telah saya ikuti.</p>
      </div>

      <div className="project-columns">
        <div className="project-block">
          <h2>Project yang telah saya buat</h2>
          <div className="stack-list">{projectList.map(renderCard)}</div>
        </div>

        <div className="project-block">
          <h2>Program yang telah saya ikuti</h2>
          <div className="stack-list">{programList.map(renderCard)}</div>
        </div>
      </div>
    </section>
  );
}
