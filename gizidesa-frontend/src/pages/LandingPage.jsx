import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Droplets,
  HeartPulse,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
  Target,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  const [activeFeature, setActiveFeature] = useState(1);
  const [activeRole, setActiveRole] = useState("kader");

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

  const features = [
    {
      icon: ClipboardList,
      title: "Input Data Risiko RT",
      description:
        "Kader posyandu mengisi enam indikator risiko melalui form sederhana berbasis pilihan agar data lebih rapi dan mudah diperbarui.",
      tag: "Kader Posyandu",
      previewTitle: "Form enam indikator",
      previewText:
        "Sanitasi, air bersih, ibu hamil, ekonomi, akses layanan kesehatan, dan pangan lokal dicatat per RT/dusun.",
      metric: "6 indikator",
    },
    {
      icon: Target,
      title: "Kalkulator IRS Otomatis",
      description:
        "Sistem menghitung Indeks Risiko Stunting dalam rentang 0–100 dan mengelompokkan wilayah menjadi rendah, sedang, atau tinggi.",
      tag: "Shared Engine",
      previewTitle: "Skor risiko otomatis",
      previewText:
        "Setiap data baru langsung diproses menjadi skor IRS, kategori risiko, faktor dominan, dan rekomendasi awal.",
      metric: "0–100",
    },
    {
      icon: MapPin,
      title: "Dashboard Prioritas",
      description:
        "Visualisasi warna membantu admin, bidan, dan kader melihat RT/dusun yang perlu diprioritaskan.",
      tag: "Dashboard",
      previewTitle: "Peta prioritas wilayah",
      previewText:
        "Wilayah rendah, sedang, dan tinggi ditampilkan dengan warna berbeda agar keputusan lebih cepat.",
      metric: "3 level",
    },
    {
      icon: HeartPulse,
      title: "Rekomendasi Intervensi",
      description:
        "Rekomendasi berbasis faktor dominan membantu bidan dan admin menentukan tindak lanjut yang lebih kontekstual.",
      tag: "Rule-Based",
      previewTitle: "Rekomendasi kontekstual",
      previewText:
        "Contoh rekomendasi: edukasi PHBS, pengingat ANC, bantuan pangan, atau rujukan layanan kesehatan.",
      metric: "otomatis",
    },
    {
      icon: Sprout,
      title: "Panduan Pangan Lokal",
      description:
        "Referensi pangan lokal bergizi mendukung edukasi komunitas berdasarkan bahan yang mudah ditemukan masyarakat.",
      tag: "Edukasi",
      previewTitle: "Pangan lokal bergizi",
      previewText:
        "Daun kelor, ikan lokal, tempe, ubi, dan bahan lokal lain dapat dicatat sebagai referensi edukasi gizi.",
      metric: "lokal",
    },
    {
      icon: BarChart3,
      title: "Tracking Intervensi",
      description:
        "Tindak lanjut seperti edukasi gizi, kunjungan kader, pendampingan ibu hamil, dan perbaikan sanitasi dapat dicatat berkala.",
      tag: "Monitoring",
      previewTitle: "Riwayat tindak lanjut",
      previewText:
        "Intervensi yang sudah direncanakan, berjalan, atau selesai dapat dipantau dari waktu ke waktu.",
      metric: "berkala",
    },
  ];

  const roles = [
    {
      key: "kader",
      icon: Users,
      title: "Kader Posyandu",
      short: "Pengumpul Data",
      description:
        "Menginput dan memperbarui data risiko per RT/dusun, melihat hasil IRS, serta menggunakan panduan pangan lokal untuk edukasi masyarakat.",
      tasks: ["Input data risiko", "Lihat IRS wilayah", "Edukasi pangan lokal"],
      color: "#1d9e75",
    },
    {
      key: "bidan",
      icon: Stethoscope,
      title: "Bidan Desa",
      short: "Pemantau Kesehatan",
      description:
        "Memantau dashboard risiko, melihat indikator ibu hamil dan kepatuhan ANC secara agregat, serta mencatat tindak lanjut pendampingan kesehatan.",
      tasks: ["Pantau dashboard", "Lihat indikator ANC", "Catat pendampingan"],
      color: "#378add",
    },
    {
      key: "admin",
      icon: ShieldCheck,
      title: "Admin Desa",
      short: "Pengelola Sistem",
      description:
        "Mengelola akun pengguna, data wilayah, referensi pangan lokal, riwayat intervensi, dan laporan prioritas program desa.",
      tasks: ["Kelola wilayah", "Kelola pangan lokal", "Lihat laporan"],
      color: "#ba7517",
    },
  ];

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

  const sdgs = [
    {
      number: "2",
      label: "SDG 2.2",
      title: "Zero Hunger",
      description: "Mendukung pencegahan malnutrisi dan pemenuhan gizi keluarga.",
      color: "#D4A017",
    },
    {
      number: "3",
      label: "SDG 3.2",
      title: "Good Health",
      description: "Mendukung pemantauan kesehatan ibu, anak, dan keluarga.",
      color: "#4C9F38",
    },
    {
      number: "6",
      label: "SDG 6.2",
      title: "Clean Water",
      description: "Menghubungkan risiko stunting dengan sanitasi dan akses air bersih.",
      color: "#26BDE2",
    },
    {
      number: "9",
      label: "SDG 9.b",
      title: "Innovation",
      description: "Mendorong teknologi digital untuk pembangunan desa berkelanjutan.",
      color: "#FD6925",
    },
  ];

  const activeFeatureData = features[activeFeature];
  const activeRoleData = useMemo(
    () => roles.find((role) => role.key === activeRole),
    [activeRole]
  );

  return (
    <div className="lp">
      <nav className="lp-nav">
        <div className="lp-brand">
          <div className="lp-brand-icon">
            <Leaf size={20} />
          </div>
          <span>GiziDesa</span>
        </div>

        <div className="lp-nav-links">
          <a href="#masalah">Masalah</a>
          <a href="#fitur">Fitur</a>
          <a href="#pengguna">Pengguna</a>
          <a href="#alur">Alur Kerja</a>
          <a href="#sdgs">SDGs</a>
        </div>

        <button className="lp-nav-cta" onClick={() => navigate("/login")}>
          Masuk
        </button>
      </nav>

      <main>
        <section className="lp-hero">
          <div className="lp-hero-bg lp-hero-bg-one" />
          <div className="lp-hero-bg lp-hero-bg-two" />

          <div className="lp-hero-left">
            <span className="lp-eyebrow">
              <Sparkles size={14} />
              Platform Pemetaan Risiko Stunting
            </span>

            <h1 className="lp-hero-title">
              Deteksi dini risiko stunting berbasis{" "}
              <span className="lp-hero-title-accent">data desa</span>
            </h1>

            <p className="lp-hero-desc">
              GiziDesa membantu kader posyandu, bidan desa, dan perangkat desa
              memetakan risiko stunting per RT/dusun, menghitung Indeks Risiko
              Stunting, serta mendokumentasikan tindak lanjut intervensi
              berbasis faktor risiko dominan.
            </p>

            <div className="lp-hero-actions">
              <button className="lp-btn-primary" onClick={() => navigate("/login")}>
                Masuk ke Sistem <ArrowRight size={18} />
              </button>
              <a className="lp-btn-ghost" href="#fitur">
                Lihat Fitur
              </a>
            </div>

            <div className="lp-trust-row">
              <div>
                <strong>RT/Dusun</strong>
                <span>unit analisis</span>
              </div>
              <div>
                <strong>IRS 0–100</strong>
                <span>skor otomatis</span>
              </div>
              <div>
                <strong>3 Role</strong>
                <span>akses berbasis peran</span>
              </div>
            </div>

            <div className="lp-disclaimer">
              <ShieldCheck size={16} />
              <span>
                GiziDesa adalah sistem pendukung keputusan, bukan alat diagnosis
                medis. Tindak lanjut tetap dilakukan oleh tenaga kesehatan berwenang.
              </span>
            </div>
          </div>

          <div className="lp-hero-right">
            <div className="lp-dashboard-card">
              <div className="lp-dashboard-top">
                <div>
                  <span>Dashboard IRS</span>
                  <h3>Prioritas Wilayah</h3>
                </div>
                <div className="lp-dashboard-icon">
                  <MapPin size={22} />
                </div>
              </div>

              <div className="lp-risk-board">
                <div className="lp-risk-cell lp-risk-low">
                  <div>
                    <strong>RT 01</strong>
                    <span>Rendah</span>
                  </div>
                  <b>28</b>
                </div>

                <div className="lp-risk-cell lp-risk-high">
                  <div>
                    <strong>RT 03</strong>
                    <span>Tinggi</span>
                  </div>
                  <b>78</b>
                </div>

                <div className="lp-risk-cell lp-risk-medium">
                  <div>
                    <strong>RT 02</strong>
                    <span>Sedang</span>
                  </div>
                  <b>51</b>
                </div>

                <div className="lp-risk-cell lp-risk-medium">
                  <div>
                    <strong>RT 04</strong>
                    <span>Sedang</span>
                  </div>
                  <b>44</b>
                </div>
              </div>

              <div className="lp-insight-card">
                <div>
                  <span>Faktor dominan</span>
                  <strong>Sanitasi dan ANC</strong>
                </div>
                <div className="lp-mini-bars">
                  <i style={{ width: "78%" }} />
                  <i style={{ width: "51%" }} />
                  <i style={{ width: "28%" }} />
                </div>
              </div>
            </div>

            <div className="lp-float lp-float-top">
              <Droplets size={18} />
              <span>Air Bersih</span>
            </div>

            <div className="lp-float lp-float-bottom">
              <Sprout size={18} />
              <span>Pangan Lokal</span>
            </div>
          </div>
        </section>

        <section id="masalah" className="lp-section">
          <div className="lp-section-header">
            <span className="lp-section-tag">Masalah yang Diselesaikan</span>
            <h2>Mengubah data lapangan menjadi dasar prioritas intervensi</h2>
            <p>
              GiziDesa dirancang untuk membantu desa melihat risiko lebih awal,
              bukan hanya mencatat kondisi setelah masalah muncul.
            </p>
          </div>

          <div className="lp-problem-grid">
            {problems.map((problem) => (
              <article className="lp-problem-card" key={problem.number}>
                <div className="lp-problem-num">{problem.number}</div>
                <h3>{problem.title}</h3>
                <p>{problem.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="fitur" className="lp-section lp-feature-section">
          <div className="lp-section-header">
            <span className="lp-section-tag">Fitur Utama</span>
            <h2>Enam fitur inti untuk pemetaan risiko stunting berbasis data</h2>
            <p>
              Bagian ini dibuat lebih interaktif agar juri langsung memahami
              hubungan antara data risiko, IRS, rekomendasi, dan tindak lanjut.
            </p>
          </div>

          <div className="lp-feature-layout">
            <div className="lp-feature-list">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = activeFeature === index;

                return (
                  <button
                    type="button"
                    className={`lp-feature-row ${isActive ? "active" : ""}`}
                    onClick={() => setActiveFeature(index)}
                    onMouseEnter={() => setActiveFeature(index)}
                    key={feature.title}
                  >
                    <div className="lp-feature-row-icon">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3>{feature.title}</h3>
                      <span>{feature.tag}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lp-feature-preview">
              <div className="lp-feature-preview-head">
                <span>{activeFeatureData.tag}</span>
                <strong>{activeFeatureData.metric}</strong>
              </div>

              <h3>{activeFeatureData.previewTitle}</h3>
              <p>{activeFeatureData.previewText}</p>

              <div className="lp-feature-preview-box">
                <div className="lp-preview-line">
                  <span>Input</span>
                  <b>Data Risiko</b>
                </div>
                <div className="lp-preview-line">
                  <span>Proses</span>
                  <b>IRS Otomatis</b>
                </div>
                <div className="lp-preview-line">
                  <span>Output</span>
                  <b>Prioritas Intervensi</b>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pengguna" className="lp-section">
          <div className="lp-section-header">
            <span className="lp-section-tag">Pengguna Sistem</span>
            <h2>Satu platform untuk tiga peran utama di desa</h2>
            <p>
              Hak akses disesuaikan dengan tanggung jawab kader posyandu, bidan
              desa, dan admin desa.
            </p>
          </div>

          <div className="lp-role-layout">
            <div className="lp-role-tabs">
              {roles.map((role) => {
                const Icon = role.icon;
                const isActive = activeRole === role.key;

                return (
                  <button
                    type="button"
                    key={role.key}
                    className={`lp-role-tab ${isActive ? "active" : ""}`}
                    style={{ "--role-color": role.color }}
                    onClick={() => setActiveRole(role.key)}
                  >
                    <Icon size={22} />
                    <div>
                      <strong>{role.title}</strong>
                      <span>{role.short}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lp-role-detail" style={{ "--role-color": activeRoleData.color }}>
              <div className="lp-role-detail-icon">
                {(() => {
                  const Icon = activeRoleData.icon;
                  return <Icon size={34} />;
                })()}
              </div>

              <span>{activeRoleData.short}</span>
              <h3>{activeRoleData.title}</h3>
              <p>{activeRoleData.description}</p>

              <div className="lp-role-task-list">
                {activeRoleData.tasks.map((task) => (
                  <div key={task}>
                    <CheckCircle2 size={18} />
                    <span>{task}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="alur" className="lp-workflow">
          <div className="lp-section-header lp-section-header-light">
            <span className="lp-section-tag">Alur Kerja</span>
            <h2>Dari input data sampai tindak lanjut intervensi</h2>
            <p>
              GiziDesa bekerja sebagai siklus pemantauan risiko yang dapat
              diperbarui sesuai kondisi lapangan.
            </p>
          </div>

          <div className="lp-workflow-grid">
            {workflow.map((item, index) => (
              <article className="lp-workflow-card" key={item.number}>
                <span className="lp-workflow-num">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {index < workflow.length - 1 && (
                  <div className="lp-workflow-arrow">
                    <ArrowRight size={18} />
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="sdgs" className="lp-section">
          <div className="lp-section-header">
            <span className="lp-section-tag">Dampak dan SDGs</span>
            <h2>Mendukung pencegahan stunting secara lebih terarah</h2>
            <p>
              GiziDesa selaras dengan agenda pembangunan berkelanjutan melalui
              pencegahan malnutrisi, kesehatan ibu-anak, sanitasi, dan inovasi digital.
            </p>
          </div>

          <div className="lp-sdg-grid">
            {sdgs.map((sdg) => (
              <article className="lp-sdg-card" key={sdg.number}>
                <div className="lp-sdg-num" style={{ background: sdg.color }}>
                  {sdg.number}
                </div>
                <span className="lp-sdg-label" style={{ color: sdg.color }}>
                  {sdg.label}
                </span>
                <h3>{sdg.title}</h3>
                <p>{sdg.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="lp-cta">
          <div className="lp-cta-content">
            <span className="lp-section-tag">Mulai Gunakan GiziDesa</span>
            <h2>Siap memetakan risiko stunting berbasis data desa?</h2>
            <p>
              Masuk sebagai kader posyandu, bidan desa, atau admin desa untuk
              mengelola data risiko, IRS, intervensi, dan laporan wilayah.
            </p>
          </div>

          <button className="lp-btn-primary" onClick={() => navigate("/login")}>
            Masuk ke Sistem <ArrowRight size={18} />
          </button>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-footer-brand">
          <div className="lp-brand lp-brand-footer">
            <div className="lp-brand-icon lp-brand-icon-footer">
              <Leaf size={18} />
            </div>
            <span>GiziDesa</span>
          </div>
          <p>
            Platform pemetaan risiko stunting berbasis data komunitas dan pangan lokal.
            Sistem pendukung keputusan untuk kader posyandu, bidan desa, dan perangkat desa.
          </p>
          <p className="lp-footer-disclaimer">
            Bukan alat diagnosis medis. Tindak lanjut tetap dilakukan oleh tenaga
            kesehatan berwenang.
          </p>
        </div>

        <div className="lp-footer-col">
          <h4>Fitur</h4>
          <span>Input Data Risiko RT</span>
          <span>Kalkulator IRS Otomatis</span>
          <span>Dashboard Prioritas</span>
          <span>Rekomendasi Intervensi</span>
          <span>Panduan Pangan Lokal</span>
          <span>Tracking Intervensi</span>
        </div>

        <div className="lp-footer-col">
          <h4>Pengguna</h4>
          <span>Kader Posyandu</span>
          <span>Bidan Desa</span>
          <span>Admin Desa</span>
        </div>

        <div className="lp-footer-col">
          <h4>Tentang</h4>
          <span>timHore</span>
          <span>Institut Teknologi Del</span>
          <span>IN:NOVATE CodeUp 2026</span>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;