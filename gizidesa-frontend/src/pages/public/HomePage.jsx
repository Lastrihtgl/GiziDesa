import {
  ArrowRight,
  BarChart3,
  Leaf,
  MapPin,
  ShieldCheck,
  Sprout,
  Target,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import PublicLayout from "../../components/public/PublicLayout";

function HomePage() {
  const navigate = useNavigate();

  return (
    <PublicLayout>
      <section className="home-hero">
        <div className="home-hero-content">
          <span className="page-badge">Platform Pemetaan Risiko Stunting</span>

          <h1>
            Deteksi dini risiko stunting berbasis{" "}
            <span>data desa</span>
          </h1>

          <p>
            GiziDesa membantu kader posyandu, bidan desa, dan perangkat desa
            memetakan risiko stunting per RT/dusun, menghitung Indeks Risiko
            Stunting, serta mencatat tindak lanjut intervensi berbasis faktor
            risiko dominan.
          </p>

          <div className="home-actions">
            <button className="primary-btn" onClick={() => navigate("/login")}>
              Masuk ke Sistem <ArrowRight size={18} />
            </button>
            <button className="secondary-btn" onClick={() => navigate("/fitur")}>
              Lihat Fitur
            </button>
          </div>

          <div className="home-note">
            <ShieldCheck size={17} />
            <span>
              GiziDesa adalah sistem pendukung keputusan, bukan alat diagnosis medis.
            </span>
          </div>
        </div>

        <div className="home-visual">
          <div className="mini-dashboard">
            <div className="mini-dashboard-header">
              <div>
                <span>Dashboard IRS</span>
                <h3>Prioritas Wilayah</h3>
              </div>
              <MapPin size={24} />
            </div>

            <div className="mini-risk-grid">
              <div className="mini-risk low">
                <strong>RT 01</strong>
                <span>Rendah</span>
                <b>28</b>
              </div>
              <div className="mini-risk high">
                <strong>RT 03</strong>
                <span>Tinggi</span>
                <b>78</b>
              </div>
              <div className="mini-risk medium">
                <strong>RT 02</strong>
                <span>Sedang</span>
                <b>51</b>
              </div>
              <div className="mini-risk medium">
                <strong>RT 04</strong>
                <span>Sedang</span>
                <b>44</b>
              </div>
            </div>

            <div className="mini-insight">
              <span>Faktor dominan</span>
              <strong>Sanitasi dan kepatuhan ANC</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="home-summary">
        <article onClick={() => navigate("/masalah")}>
          <div className="summary-icon">
            <Target size={22} />
          </div>
          <h3>Masalah yang Diselesaikan</h3>
          <p>
            Membantu desa mengubah data lapangan menjadi dasar prioritas intervensi.
          </p>
        </article>

        <article onClick={() => navigate("/fitur")}>
          <div className="summary-icon">
            <BarChart3 size={22} />
          </div>
          <h3>Fitur Inti</h3>
          <p>
            Input data risiko, IRS otomatis, dashboard, rekomendasi, pangan lokal,
            dan tracking intervensi.
          </p>
        </article>

        <article onClick={() => navigate("/pengguna")}>
          <div className="summary-icon">
            <Users size={22} />
          </div>
          <h3>Akses Berbasis Peran</h3>
          <p>
            Kader, bidan, dan admin memiliki akses sesuai tanggung jawab masing-masing.
          </p>
        </article>

        <article onClick={() => navigate("/sdgs")}>
          <div className="summary-icon">
            <Sprout size={22} />
          </div>
          <h3>Dukungan SDGs</h3>
          <p>
            Selaras dengan pencegahan malnutrisi, kesehatan ibu-anak, sanitasi,
            dan inovasi digital.
          </p>
        </article>
      </section>

      <section className="home-cta">
        <div>
          <span>Mulai gunakan GiziDesa</span>
          <h2>Siap memetakan risiko stunting berbasis data desa?</h2>
          <p>
            Masuk sebagai kader posyandu, bidan desa, atau admin desa untuk mulai
            mengelola data risiko, IRS, intervensi, dan laporan wilayah.
          </p>
        </div>

        <button className="primary-btn" onClick={() => navigate("/login")}>
          Masuk ke Sistem <ArrowRight size={18} />
        </button>
      </section>
    </PublicLayout>
  );
}

export default HomePage;