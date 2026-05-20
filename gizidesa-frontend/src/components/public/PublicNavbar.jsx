import { Leaf } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

function PublicNavbar() {
  const navigate = useNavigate();

  const navItems = [
    { label: "Beranda", path: "/" },
    { label: "Masalah", path: "/masalah" },
    { label: "Fitur", path: "/fitur" },
    { label: "Pengguna", path: "/pengguna" },
    { label: "Alur Kerja", path: "/alur-kerja" },
    { label: "SDGs", path: "/sdgs" },
  ];

  return (
    <nav className="public-nav">
      <div className="public-brand" onClick={() => navigate("/")}>
        <div className="public-brand-icon">
          <Leaf size={20} />
        </div>
        <span>GiziDesa</span>
      </div>

      <div className="public-nav-links">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "public-nav-link active" : "public-nav-link"
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      <button className="public-login-btn" onClick={() => navigate("/login")}>
        Masuk
      </button>
    </nav>
  );
}

export default PublicNavbar;