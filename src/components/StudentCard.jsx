function StudentCard({
  name,
  studentId,
  course
}) {
  return (
    <div className="card">

      <h2>{name}</h2>

      <p>
        <strong>Student ID:</strong>
        {" "}
        {studentId}
      </p>

      <p>
        <strong>Course:</strong>
        {" "}
        {course}
      </p>

    </div>
  );
}

export default StudentCard;