import StudentCard from "../components/StudentCard";

function ComponentsPage() {
  return (
    <div className="container">

      <h1>Components Demonstration</h1>

      <p>
        Components allow us to create reusable UI
        elements. The StudentCard component is reused
        multiple times below.
      </p>

      <StudentCard
        name="Bhuban Yogi"
        studentId="2530031"
        course="React"
      />

      <StudentCard
        name="Hukum Chand"
        studentId="2530039"
        course="React"
      />

    </div>
  );
}

export default ComponentsPage;