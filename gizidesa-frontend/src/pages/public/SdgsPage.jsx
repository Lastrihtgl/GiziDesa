import PublicLayout from "../../components/public/PublicLayout";

function SdgsPage() {
  const sdgs = [
    {
      number: "2",
      label: "SDG 2.2",
      title: "Zero Hunger",
      description: "Mendukung pencegahan malnutrisi dan pemenuhan gizi keluarga di pedesaan.",
      color: "#D4A017",
    },
    {
      number: "3",
      label: "SDG 3.2",
      title: "Good Health",
      description: "Mendukung pemantauan kesehatan ibu, anak, dan keluarga berbasis data wilayah.",
      color: "#4C9F38",
    },
    {
      number: "6",
      label: "SDG 6.2",
      title: "Clean Water",
      description: "Menghubungkan risiko stunting dengan kondisi sanitasi dan akses air bersih.",
      color: "#26BDE2",
    },
    {
      number: "9",
      label: "SDG 9.b",
      title: "Innovation",
      description: "Mendorong pemanfaatan teknologi digital untuk pembangunan desa yang berkelanjutan.",
      color: "#FD6925",
    },
  ];

  return (
    <PublicLayout>
      <section className="public-detail-section">
        <div className="public-section-header">
          <span>Dampak dan SDGs</span>
          <h1>Mendukung pencegahan stunting secara lebih terarah</h1>
          <p>
            GiziDesa selaras dengan agenda pembangunan berkelanjutan melalui
            pencegahan malnutrisi, kesehatan ibu-anak, sanitasi, dan inovasi digital desa.
          </p>
        </div>

        <div className="sdg-page-grid">
          {sdgs.map((sdg) => (
            <article className="sdg-page-card" key={sdg.number}>
              <div className="sdg-page-number" style={{ background: sdg.color }}>
                {sdg.number}
              </div>
              <span style={{ color: sdg.color }}>{sdg.label}</span>
              <h3>{sdg.title}</h3>
              <p>{sdg.description}</p>
            </article>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}

export default SdgsPage;