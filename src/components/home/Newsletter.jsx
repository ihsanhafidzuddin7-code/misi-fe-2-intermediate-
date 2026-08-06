function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter-content">
        <small>NEWSLETTER</small>

        <h2>Mau Belajar Lebih Banyak?</h2>

        <p>
          Daftarkan dirimu untuk mendapatkan informasi terbaru mengenai kelas
          baru dan promo menarik dari Videobelajar.
        </p>

        <form className="newsletter-form">
          <input
            type="email"
            placeholder="Masukkan Email Kamu"
          />

          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  )
}

export default Newsletter