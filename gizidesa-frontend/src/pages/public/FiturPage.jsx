import {
  BarChart3,
  ClipboardList,
  HeartPulse,
  MapPin,
  Sprout,
  Target,
} from "lucide-react";
import PublicLayout from "../../components/public/PublicLayout";

function FiturPage() {
  const features = [
    {
      icon: ClipboardList,
      title: "Input Data Risiko RT",
      description:
        "Kader posyandu mengisi enam indikator risiko melalui form sederhana berbasis pilihan.",
      output: "Data risiko per RT/dusun",
    },
    {
      icon: Target,
      title: "Kalkulator IRS Otomatis",
      description:
        "Sistem menghitung Indeks Risiko Stunting dalam rentang 0–100.",
      output: "Skor IRS dan kategori risiko",
    },
    {
      icon: MapPin,
      title: "Dashboard Prioritas Wilayah",
      description:
        "Menampilkan RT/dusun prioritas berdasarkan kategori risiko dan faktor dominan.",
      output: "Prioritas wilayah",
    },
    {
      icon: HeartPulse,
      title: "Rekomendasi Intervensi",
      description:
        "Memberikan rekomendasi awal berbasis faktor risiko dominan.",
      output: "Saran tindak lanjut",
    },
    {
      icon: Sprout,
      title: "Panduan Pangan Lokal",
      description:
        "Menyediakan referensi pangan lokal bergizi untuk edukasi komunitas.",
      output: "Edukasi pangan lokal",
    },
    {
      icon: BarChart3,
      title: "Tracking Intervensi",
      description:
        "Mencatat tindak lanjut seperti edukasi gizi, kunjungan kader, dan perbaikan sanitasi.",
      output: "Riwayat intervensi",
    },
  ];

  return (
    <PublicLayout>
      <section className="public-detail-section">
        <div className="public-section-header">
          <span>Fitur Utama</span>
          <h1>Enam fitur inti GiziDesa</h1>
          <p>
            Setiap fitur mendukung pencatatan risiko, perhitungan IRS,
            rekomendasi intervensi, dan pemantauan tindak lanjut di tingkat desa.
          </p>
        </div>

        <div className="feature-page-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="feature-page-card" key={feature.title}>
                <div className="feature-page-icon">
                  <Icon size={24} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span>{feature.output}</span>
              </article>
            );
          })}
        </div>
      </section>
    </PublicLayout>
  );
}

export default FiturPage;