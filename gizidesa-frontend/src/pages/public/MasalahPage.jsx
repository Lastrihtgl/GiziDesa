import PublicLayout from "../../components/public/PublicLayout";

function MasalahPage() {
  const problems = [
    {
      number: "01",
      title: "Pendataan belum terstruktur",
      text: "Data posyandu masih sering dicatat manual sehingga sulit dianalisis secara cepat.",
    },
    {
      number: "02",
      title: "Prioritas wilayah belum jelas",
      text: "Desa memerlukan dasar data untuk menentukan RT atau dusun yang perlu dipantau lebih awal.",
    },
    {
      number: "03",
      title: "Faktor risiko belum terintegrasi",
      text: "Sanitasi, air bersih, ekonomi, ANC, akses layanan, dan pangan lokal belum terbaca sebagai satu kesatuan risiko.",
    },
    {
      number: "04",
      title: "Intervensi sulit dipantau",
      text: "Tindak lanjut program belum selalu terdokumentasi sehingga perubahan kondisi wilayah sulit dilihat.",
    },
  ];

  return (
    <PublicLayout>
      <section className="public-detail-section">
        <div className="public-section-header">
          <span>Masalah yang Diselesaikan</span>
          <h1>Mengubah data lapangan menjadi dasar prioritas intervensi</h1>
          <p>
            GiziDesa dirancang untuk membantu desa melihat risiko lebih awal,
            bukan hanya mencatat kondisi setelah masalah muncul.
          </p>
        </div>

        <div className="problem-page-grid">
          {problems.map((problem) => (
            <article className="problem-page-card" key={problem.number}>
              <div>{problem.number}</div>
              <h3>{problem.title}</h3>
              <p>{problem.text}</p>
            </article>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}

export default MasalahPage;