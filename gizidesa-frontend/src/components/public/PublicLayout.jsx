import { Leaf } from "lucide-react";
import PublicNavbar from "./PublicNavbar";

function PublicLayout({ children }) {
  return (
    <div className="public-page">
      <PublicNavbar />

      <main>{children}</main>

      <footer className="public-footer">
        <div>
          <div className="public-footer-brand">
            <div className="public-brand-icon footer">
              <Leaf size={18} />
            </div>
            <span>GiziDesa</span>
          </div>
          <p>
            Platform pemetaan risiko stunting berbasis data komunitas dan pangan
            lokal. Sistem ini berfungsi sebagai pendukung keputusan, bukan alat
            diagnosis medis.
          </p>
        </div>

        <div>
          <h4>Fitur</h4>
          <span>Input Data Risiko</span>
          <span>Kalkulator IRS</span>
          <span>Dashboard Prioritas</span>
          <span>Tracking Intervensi</span>
        </div>

        <div>
          <h4>Pengguna</h4>
          <span>Kader Posyandu</span>
          <span>Bidan Desa</span>
          <span>Admin Desa</span>
        </div>
      </footer>
    </div>
  );
}

export default PublicLayout;