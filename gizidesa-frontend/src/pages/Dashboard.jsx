import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("gizidesa_user"));

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await axiosInstance.get("/dashboard");
        setDashboard(response.data.data);
      } catch (error) {
        console.error("Gagal mengambil dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("gizidesa_token");
    localStorage.removeItem("gizidesa_user");
    window.location.href = "/login";
  };

  if (loading) {
    return <div className="page-loading">Memuat dashboard...</div>;
  }

  return (
    <div className="dashboard-page">
      <header className="topbar">
        <div>
          <h1>Dashboard GiziDesa</h1>
          <p>Selamat datang, {user?.name}</p>
        </div>

        <button onClick={handleLogout} className="logout-button">
          Keluar
        </button>
      </header>

      <section className="summary-grid">
        <div className="summary-card">
          <span>Total Wilayah</span>
          <strong>{dashboard?.ringkasan?.total_wilayah ?? 0}</strong>
        </div>

        <div className="summary-card">
          <span>Data Risiko</span>
          <strong>{dashboard?.ringkasan?.total_data_risiko ?? 0}</strong>
        </div>

        <div className="summary-card">
          <span>Risiko Rendah</span>
          <strong>{dashboard?.ringkasan?.risiko_rendah ?? 0}</strong>
        </div>

        <div className="summary-card">
          <span>Risiko Sedang</span>
          <strong>{dashboard?.ringkasan?.risiko_sedang ?? 0}</strong>
        </div>

        <div className="summary-card">
          <span>Risiko Tinggi</span>
          <strong>{dashboard?.ringkasan?.risiko_tinggi ?? 0}</strong>
        </div>
      </section>

      <section className="content-card">
        <h2>Wilayah Prioritas</h2>

        {dashboard?.wilayah_prioritas?.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Wilayah</th>
                <th>Periode</th>
                <th>Skor IRS</th>
                <th>Kategori</th>
                <th>Faktor Dominan</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.wilayah_prioritas.map((item) => (
                <tr key={item.id}>
                  <td>
                    {item.nama_dusun} - {item.nama_rt}
                  </td>
                  <td>{item.periode}</td>
                  <td>{item.skor_irs}</td>
                  <td>{item.kategori_risiko}</td>
                  <td>{item.faktor_dominan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Belum ada data prioritas wilayah.</p>
        )}
      </section>
    </div>
  );
}

export default Dashboard;