import { ArrowRight } from "lucide-react";
import PublicLayout from "../../components/public/PublicLayout";

function AlurKerjaPage() {
  const workflow = [
    {
      number: "01",
      title: "Input Data RT",
      description:
        "Kader mencatat enam indikator risiko komunitas per RT/dusun melalui form sederhana.",
    },
    {
      number: "02",
      title: "Hitung IRS",
      description:
        "Backend menghitung skor risiko otomatis dan menentukan kategori rendah, sedang, atau tinggi.",
    },
    {
      number: "03",
      title: "Baca Prioritas",
      description:
        "Dashboard menampilkan wilayah prioritas beserta faktor risiko dominan yang perlu diperhatikan.",
    },
    {
      number: "04",
      title: "Catat Intervensi",
      description:
        "Bidan atau admin mencatat tindak lanjut untuk memantau perubahan risiko pada periode berikutnya.",
    },
  ];

  return (
    <PublicLayout>
      <section className="workflow-page">
        <div className="public-section-header light">
          <span>Alur Kerja</span>
          <h1>Dari input data sampai tindak lanjut intervensi</h1>
          <p>
            GiziDesa bekerja sebagai siklus pemantauan risiko yang dapat
            diperbarui sesuai kondisi lapangan.
          </p>
        </div>

        <div className="workflow-page-grid">
          {workflow.map((item, index) => (
            <article className="workflow-page-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {index < workflow.length - 1 && (
                <div className="workflow-arrow">
                  <ArrowRight size={18} />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}

export default AlurKerjaPage;