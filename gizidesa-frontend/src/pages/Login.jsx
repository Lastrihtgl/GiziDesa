import {
  ArrowLeft,
  Building2,
  Eye,
  EyeOff,
  HeartPulse,
  Leaf,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

function Login() {
  const navigate = useNavigate();

  const roles = [
    {
      key: "kader_posyandu",
      title: "Kader Posyandu",
      label: "Pengumpul Data",
      description: "Input dan pembaruan data risiko wilayah.",
      icon: UserRound,
      email: "kader@gizidesa.test",
    },
    {
      key: "bidan_desa",
      title: "Bidan Desa",
      label: "Pemantau Kesehatan",
      description: "Pemantauan risiko dan tindak lanjut kesehatan.",
      icon: HeartPulse,
      email: "bidan@gizidesa.test",
    },
    {
      key: "admin_desa",
      title: "Admin Desa",
      label: "Pengelola Sistem",
      description: "Pengelolaan data, laporan, dan program desa.",
      icon: Building2,
      email: "admin@gizidesa.test",
    },
  ];

  const [selectedRole, setSelectedRole] = useState("admin_desa");
  const [form, setForm] = useState({
    email: "admin@gizidesa.test",
    password: "password123",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const activeRole = roles.find((role) => role.key === selectedRole);

  const handleRoleChange = (role) => {
    setSelectedRole(role.key);
    setForm((prev) => ({
      ...prev,
      email: role.email,
    }));
    setError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await axiosInstance.post("/login", {
        email: form.email,
        password: form.password,
      });

      const user = response.data.user;
      const token = response.data.token;

      if (!user || !token) {
        setError("Response login tidak lengkap. Periksa kembali backend.");
        return;
      }

      if (user.role !== selectedRole) {
        setError("Akun yang digunakan tidak sesuai dengan peran yang dipilih.");
        return;
      }

      localStorage.setItem("gizidesa_token", token);
      localStorage.setItem("gizidesa_user", JSON.stringify(user));

      if (rememberMe) {
        localStorage.setItem("gizidesa_remember_role", selectedRole);
      } else {
        localStorage.removeItem("gizidesa_remember_role");
      }

      navigate("/dashboard");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.errors?.email?.[0] ||
        "Login gagal. Periksa email dan password.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-modern-page">
      <button className="login-back-button" onClick={() => navigate("/")}>
        <ArrowLeft size={18} />
        Kembali ke Beranda
      </button>

      <div className="login-modern-shell">
        <section className="login-modern-panel">
          <div className="login-modern-brand">
            <div className="login-modern-brand-icon">
              <Leaf size={24} />
            </div>
            <span>GiziDesa</span>
          </div>

          <div className="login-panel-content">
            <span>Platform Kesehatan Desa</span>
            <h1>Masuk sesuai peran pengguna</h1>
            <p>
              GiziDesa digunakan oleh kader posyandu, bidan desa, dan admin desa
              untuk memetakan risiko stunting, membaca hasil IRS, serta mencatat
              tindak lanjut intervensi.
            </p>

            <div className="login-panel-points">
              <div>
                <strong>6</strong>
                <span>Indikator Risiko</span>
              </div>
              <div>
                <strong>IRS</strong>
                <span>Skor Otomatis</span>
              </div>
              <div>
                <strong>3</strong>
                <span>Peran Pengguna</span>
              </div>
            </div>
          </div>
        </section>

        <section className="login-modern-card">
          <div className="login-title">
            <span>Autentikasi Pengguna</span>
            <h2>Masuk ke Sistem</h2>
            <p>Pilih peran, lalu masukkan email dan password akun.</p>
          </div>

          {error && <div className="login-alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="login-modern-form">
            <div className="login-form-group">
              <label>Pilih Peran</label>

              <div className="login-role-grid">
                {roles.map((role) => {
                  const Icon = role.icon;
                  const active = selectedRole === role.key;

                  return (
                    <button
                      key={role.key}
                      type="button"
                      className={`login-role-card ${active ? "active" : ""}`}
                      onClick={() => handleRoleChange(role)}
                    >
                      <div className="login-role-icon">
                        <Icon size={22} />
                      </div>

                      <div>
                        <strong>{role.title}</strong>
                        <span>{role.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="login-selected-role">
              <strong>{activeRole?.title}</strong>
              <span>{activeRole?.description}</span>
            </div>

            <div className="login-form-group">
              <label>Email</label>
              <div className="login-input-wrapper">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Masukkan email"
                  required
                />
              </div>
            </div>

            <div className="login-form-group">
              <label>Password</label>
              <div className="login-input-wrapper">
                <LockKeyhole size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Masukkan password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="login-form-row">
              <label className="remember-check">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />
                <span>Ingat peran saya</span>
              </label>

              <span className="login-help-text">Gunakan akun uji sesuai role.</span>
            </div>

            <button className="login-submit-modern" type="submit" disabled={loading}>
              {loading ? "Memproses..." : "Masuk ke Dashboard"}
            </button>

            <div className="login-demo-box">
              <p>Akun uji:</p>
              <div>
                <span>Admin</span>
                <strong>admin@gizidesa.test</strong>
              </div>
              <div>
                <span>Kader</span>
                <strong>kader@gizidesa.test</strong>
              </div>
              <div>
                <span>Bidan</span>
                <strong>bidan@gizidesa.test</strong>
              </div>
              <small>Password semua akun: password123</small>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

export default Login;