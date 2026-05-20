import { CheckCircle2, ShieldCheck, Stethoscope, Users } from "lucide-react";
import { useState } from "react";
import PublicLayout from "../../components/public/PublicLayout";

function PenggunaPage() {
  const roles = [
    {
      key: "kader",
      icon: Users,
      title: "Kader Posyandu",
      label: "Pengumpul Data",
      description:
        "Menginput dan memperbarui data risiko per RT/dusun, melihat hasil IRS, serta menggunakan panduan pangan lokal untuk edukasi masyarakat.",
      tasks: ["Input data risiko", "Lihat IRS wilayah", "Edukasi pangan lokal"],
      color: "#1d9e75",
    },
    {
      key: "bidan",
      icon: Stethoscope,
      title: "Bidan Desa",
      label: "Pemantau Kesehatan",
      description:
        "Memantau dashboard risiko, melihat indikator ibu hamil dan kepatuhan ANC secara agregat, serta mencatat tindak lanjut pendampingan.",
      tasks: ["Pantau dashboard", "Lihat indikator ANC", "Catat pendampingan"],
      color: "#378add",
    },
    {
      key: "admin",
      icon: ShieldCheck,
      title: "Admin Desa",
      label: "Pengelola Sistem",
      description:
        "Mengelola akun pengguna, data wilayah, referensi pangan lokal, riwayat intervensi, dan laporan prioritas program desa.",
      tasks: ["Kelola wilayah", "Kelola pangan lokal", "Lihat laporan"],
      color: "#ba7517",
    },
  ];

  const [activeRole, setActiveRole] = useState(roles[0]);

  const ActiveIcon = activeRole.icon;

  return (
    <PublicLayout>
      <section className="public-detail-section">
        <div className="public-section-header">
          <span>Pengguna Sistem</span>
          <h1>Akses berbasis peran untuk tiga pengguna utama</h1>
          <p>
            Setiap pengguna memiliki akses sesuai tanggung jawabnya dalam proses
            pemetaan risiko dan tindak lanjut intervensi.
          </p>
        </div>

        <div className="role-page-layout">
          <div className="role-page-tabs">
            {roles.map((role) => {
              const Icon = role.icon;

              return (
                <button
                  key={role.key}
                  style={{ "--role-color": role.color }}
                  className={
                    activeRole.key === role.key
                      ? "role-page-tab active"
                      : "role-page-tab"
                  }
                  onClick={() => setActiveRole(role)}
                >
                  <Icon size={22} />
                  <div>
                    <strong>{role.title}</strong>
                    <span>{role.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="role-page-detail" style={{ "--role-color": activeRole.color }}>
            <div className="role-detail-icon">
              <ActiveIcon size={34} />
            </div>
            <span>{activeRole.label}</span>
            <h2>{activeRole.title}</h2>
            <p>{activeRole.description}</p>

            <div className="role-task-grid">
              {activeRole.tasks.map((task) => (
                <div key={task}>
                  <CheckCircle2 size={18} />
                  <span>{task}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

export default PenggunaPage;