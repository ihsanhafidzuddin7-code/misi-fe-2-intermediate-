import { useState } from "react";
import CourseCard from "./CourseCard";

function Course({ courses, setCourses }) {
  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    mentor: "",
    job: "",
    price: "",
  });

  // Mengubah isi form
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Create dan Update Course
  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.title ||
      !formData.description ||
      !formData.mentor ||
      !formData.job ||
      !formData.price
    ) {
      alert("Semua data course harus diisi.");
      return;
    }

    // UPDATE
    if (editingId !== null) {
      const updatedCourses = courses.map((course) => {
        if (course.id === editingId) {
          return {
            ...course,
            title: formData.title,
            description: formData.description,
            mentor: formData.mentor,
            job: formData.job,
            price: formData.price,
          };
        }

        return course;
      });

      setCourses(updatedCourses);

      setFormData({
        title: "",
        description: "",
        mentor: "",
        job: "",
        price: "",
      });

      setEditingId(null);
      setShowForm(false);

      return;
    }

    // CREATE
    const newCourse = {
      id: Date.now(),
      image: courses[0]?.image,
      avatar: courses[0]?.avatar,
      title: formData.title,
      description: formData.description,
      mentor: formData.mentor,
      job: formData.job,
      price: formData.price,
    };

    setCourses([...courses, newCourse]);

    setFormData({
      title: "",
      description: "",
      mentor: "",
      job: "",
      price: "",
    });

    setShowForm(false);
  };

  // Membuka form untuk Edit
  const handleEdit = (course) => {
    setFormData({
      title: course.title,
      description: course.description,
      mentor: course.mentor,
      job: course.job,
      price: course.price,
    });

    setEditingId(course.id);
    setShowForm(true);
  };

  // Membatalkan Edit
  const handleCancelEdit = () => {
    setFormData({
      title: "",
      description: "",
      mentor: "",
      job: "",
      price: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Delete Course
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Apakah kamu yakin ingin menghapus course ini?"
    );

    if (!confirmDelete) {
      return;
    }

    const filteredCourses = courses.filter((course) => course.id !== id);

    setCourses(filteredCourses);
  };

  return (
    <section className="course-section">
      <div className="course-header">
        <div>
          <h2>Koleksi Video Pembelajaran Unggulan</h2>

          <p>
            Jelajahi berbagai video pembelajaran untuk meningkatkan skill dan
            pengetahuanmu.
          </p>
        </div>

        <button
          type="button"
          className="add-course-button"
          onClick={() => {
            if (showForm) {
              handleCancelEdit();
            } else {
              setShowForm(true);
            }
          }}
        >
          {showForm ? "Tutup Form" : "+ Tambah Course"}
        </button>
      </div>

      {/* FORM CREATE / UPDATE */}
      {showForm && (
        <div className="course-form">
          <h3>
            {editingId !== null ? "Edit Course" : "Tambah Course Baru"}
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Nama Course</label>

              <input
                id="title"
                name="title"
                type="text"
                placeholder="Masukkan nama course"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Deskripsi</label>

              <textarea
                id="description"
                name="description"
                placeholder="Masukkan deskripsi course"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="mentor">Nama Mentor</label>

              <input
                id="mentor"
                name="mentor"
                type="text"
                placeholder="Masukkan nama mentor"
                value={formData.mentor}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="job">Pekerjaan Mentor</label>

              <input
                id="job"
                name="job"
                type="text"
                placeholder="Contoh: Frontend Developer"
                value={formData.job}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">Harga</label>

              <input
                id="price"
                name="price"
                type="text"
                placeholder="Contoh: Rp 300.000"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div className="form-buttons">
              <button type="submit" className="submit-course-button">
                {editingId !== null ? "Update Course" : "Tambah Course"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="cancel-course-button"
                  onClick={handleCancelEdit}
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* CATEGORY */}
      <div className="course-category">
        <button className="active">Semua Kelas</button>

        <button>Teknologi</button>

        <button>Bisnis</button>

        <button>Desain</button>

        <button>Marketing</button>
      </div>

      {/* COURSE LIST */}
      <div className="course-grid" id="course">
        {courses.map((course) => (
          <div key={course.id} className="course-item">
            <CourseCard
              image={course.image}
              title={course.title}
              description={course.description}
              mentor={course.mentor}
              job={course.job}
              avatar={course.avatar}
              price={course.price}
            />

            <div className="course-actions">
              <button
                type="button"
                className="edit-course-button"
                onClick={() => handleEdit(course)}
              >
                Edit
              </button>

              <button
                type="button"
                className="delete-course-button"
                onClick={() => handleDelete(course.id)}
              >
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Course;