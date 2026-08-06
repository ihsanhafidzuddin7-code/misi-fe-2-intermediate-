import { Link } from "react-router-dom";
import googleLogo from "../assets/google.png";
import Logo from "../components/Logo";
import PasswordInput from "../components/common/PasswordInput";
import "../styles/login.css";

function Login() {

  return (
    <>
      <Logo />

      <section className="container">
        <div className="login-box">

          <h2>Masuk ke Akun</h2>

          <p>Yuk, lanjutkan belajar di Videobelajar.</p>

          <form>

            <label>Email</label>

            <input
              type="email"
              placeholder="Masukkan email"
            />


            <label>Password</label>

           <PasswordInput
  placeholder="Masukkan password"
/>


            <div className="forgot">
              <a href="#">
                Lupa Password?
              </a>
            </div>


            <button 
  type="submit"
  className="login-submit-btn"
>
  Masuk
</button>


            <Link 
              to="/register"
              className="register-btn"
            >
              Daftar
            </Link>


            <div className="divider">
              <span>atau</span>
            </div>


            <button className="google-btn">

              <img 
                src={googleLogo}
                alt="Google"
              />

              Masuk dengan Google

            </button>


          </form>

        </div>
      </section>
    </>
  );
}

export default Login;