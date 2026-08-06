import { useState } from "react";
import Logo from "../Logo";
import avatar from "../../assets/avatar2.jpg";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <nav className="navbar">
        <Logo />

        <div className="nav-right">
          <a href="#" className="kategori-link">
            Kategori
          </a>

          <div className="profile-menu">
            <div
              className="profile"
              onClick={() => setOpen(!open)}
            >
              <img
                src={avatar}
                alt="Profile"
              />
            </div>

            {open && (
              <div className="dropdown">
                <a href="#">Profil Saya</a>

                <a href="#">Kelas Saya</a>

                <a href="#">Pesanan Saya</a>

                <hr />

                <a href="#" className="logout">
                  Keluar
                  <span>→</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;