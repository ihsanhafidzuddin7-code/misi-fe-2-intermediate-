import { useState } from "react";
import Header from "../components/layout/Header";
import Hero from "../components/home/Hero";
import Course from "../components/home/Course";
import Newsletter from "../components/home/Newsletter";
import Footer from "../components/layout/Footer";
import coursesData from "../data/courses";

function Home() {
  const [courses, setCourses] = useState(coursesData);

  return (
    <>
      <Header />

      <main>
        <Hero />

        <Course courses={courses} setCourses={setCourses} />

        <Newsletter />
      </main>

      <Footer />
    </>
  );
}

export default Home;