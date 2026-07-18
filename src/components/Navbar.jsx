// Menu navigasi atas. Tampil terus di semua halaman.
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo aplikasi, klik untuk pulang ke halaman utama */}
      <NavLink to="/" className="brand-logo">
        Tudu<span>Lis</span>
      </NavLink>

      {/* Tombol navigasi. Kalau sedang aktif, tampilannya akan menyala (active) */}
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          Tugas
        </NavLink>
        <NavLink to="/hasil" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          Hasil
        </NavLink>
        <NavLink to="/project" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          Project
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          Tentang
        </NavLink>
      </div>
    </nav>
  );
}
