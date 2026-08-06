function Footer() {
  return (
    <footer>
      <div className="footer-container">

        <div className="footer-about">
          <h2 className="logo">
            <span className="orange">video</span>
            <span className="yellow">belajar</span>
          </h2>

          <p>
            Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!
          </p>

          <p>Jl. Usman Effendi No.50 Lowokwaru, Malang</p>

          <p>+62-877-7123-1234</p>
        </div>

        <div className="footer-menu">
          <h4>Kategori</h4>

          <a href="#">Digital & Teknologi</a>
          <a href="#">Pemasaran</a>
          <a href="#">Manajemen Bisnis</a>
          <a href="#">Pengembangan Diri</a>
          <a href="#">Desain</a>
        </div>

        <div className="footer-menu">
          <h4>Perusahaan</h4>

          <a href="#">Tentang Kami</a>
          <a href="#">FAQ</a>
          <a href="#">Kebijakan Privasi</a>
          <a href="#">Ketentuan Layanan</a>
          <a href="#">Bantuan</a>
        </div>

        <div className="footer-menu">
          <h4>Komunitas</h4>

          <a href="#">Tips Sukses</a>
          <a href="#">Blog</a>

          <div className="social">
            <a href="#">
              <i className="fab fa-linkedin"></i>
            </a>

            <a href="#">
              <i className="fab fa-facebook"></i>
            </a>

            <a href="#">
              <i className="fab fa-instagram"></i>
            </a>

            <a href="#">
              <i className="fab fa-twitter"></i>
            </a>
          </div>
        </div>

      </div>

      <div className="copyright">
        © 2026 Videobelajar. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;