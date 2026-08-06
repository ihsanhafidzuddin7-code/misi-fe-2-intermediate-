import { Link } from "react-router-dom";
import googleLogo from "../assets/google.png";
import Logo from "../components/Logo";
import PasswordInput from "../components/common/PasswordInput";
import indonesiaFlag from "../assets/indonesia.png";
import "../styles/register.css";

function Register() {
  return (
    <>
      <Logo />

      <section className="container">
        <div className="register-box">
          <h2>Pendaftaran Akun</h2>

          <p>Yuk, daftarkan akunmu sekarang juga!</p>

          <form>
            <label>Nama Lengkap</label>

            <input
              type="text"
              placeholder="Masukkan nama lengkap"
            />

            <label>Email</label>

            <input
              type="email"
              placeholder="Masukkan email"
            />

            <label>Nomor HP</label>

            <div className="phone">
              <div className="country-code">
  <img src={indonesiaFlag} alt="Indonesia" />

  <select>
    <option value="+62">+62</option>
  </select>
</div>

              <input
                type="text"
                placeholder="81234567890"
              />
            </div>

            <label>Password</label>

            <PasswordInput placeholder="Masukkan password" />

            <label>Konfirmasi Password</label>

            <PasswordInput placeholder="Konfirmasi password" />

            <div className="forgot">
              <a href="#">Lupa Password?</a>
            </div>

            <button
              type="submit"
              className="register-btn"
            >
              Daftar
            </button>

            <Link
              to="/login"
              className="login-link-btn"
            >
              Masuk
            </Link>

            <div className="divider">
              <span>atau</span>
            </div>

            <button
              type="button"
              className="google-btn"
            >
              <img
                src={googleLogo}
                alt="Google"
              />

              Daftar dengan Google
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

export default Register;