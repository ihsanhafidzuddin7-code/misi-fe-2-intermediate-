import CourseCard from './CourseCard'

import avatar from '../../assets/avatar.jpg'
import avatar2 from "../../assets/avatar2.jpg";
import avatar3 from "../../assets/avatar3.jpg";
import avatar4 from "../../assets/avatar4.jpg";
import avatar5 from "../../assets/avatar5.jpg";
import avatar6 from "../../assets/avatar6.jpg";
import avatar7 from "../../assets/avatar7.jpg";
import avatar8 from "../../assets/avatar8.jpg";
import avatar9 from "../../assets/avatar9.jpg";
import avatar10 from "../../assets/avatar10.jpg";

import course1 from '../../assets/course1.jpg'
import course2 from '../../assets/course2.jpg'
import course3 from '../../assets/course3.jpg'
import course4 from '../../assets/course4.jpg'
import course5 from '../../assets/course5.jpg'
import course6 from '../../assets/course6.jpg'
import course7 from '../../assets/course7.jpg'
import course8 from '../../assets/course8.jpg'
import course9 from '../../assets/course9.jpg'

const courses = [
  course1,
  course2,
  course9,
  course3,
  course4,
  course5,
  course6,
  course7,
  course8,
]

const avatars = [
  avatar3,
  avatar4,
  avatar5,
  avatar6,
  avatar7,
  avatar8,
  avatar9,
  avatar10,
  avatar3,
];

function Course() {
  return (
    <section className="course">
      <h2>Koleksi Video Pembelajaran Unggulan</h2>

      <p>Jelajahi Course Pilihan Terbaik Untukmu.</p>

      <div className="kategori">
        <a className="active" href="#">
          Semua Kelas
        </a>

        <a href="#">Pemasaran</a>
        <a href="#">Desain</a>
        <a href="#">Pengembangan Diri</a>
        <a href="#">Bisnis</a>
      </div>

      <div className="course-grid">
        {courses.map((course, index) => (
          <CourseCard
            key={index}
            image={course}
            avatar={avatars[index]}
            title="Big 4 Auditor Financial Analyst"
            description="Mulai transformasi dengan instruktur profesional dan materi terbaru."
            mentor="Jenna Ortega"
            job="Senior Accountant di Gojek"
            price="Rp300K"
          />
        ))}
      </div>
    </section>
  )
}

export default Course