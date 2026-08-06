function CourseCard({
  image,
  title,
  description,
  mentor,
  job,
  avatar,
  price,
}) {
  return (
    <div className="card">
      <img src={image} alt={title} />

      <div className="content">
        <h3>{title}</h3>

        <p>{description}</p>

        <div className="mentor">
          <img src={avatar} alt={mentor} />

          <div>
            <strong>{mentor}</strong>
            <small>{job}</small>
          </div>
        </div>

        <div className="bottom">
          ⭐⭐⭐⭐⭐
          <span>{price}</span>
        </div>
      </div>
    </div>
  )
}

export default CourseCard