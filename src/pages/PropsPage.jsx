import StudentCard from "../components/StudentCard";

function PropsPage() {
  return (
    <div className="container">

      <h1>Props Demonstration</h1>

      <p>
        Props are used to pass data from a parent
        component to a child component.
      </p>

      <StudentCard
        name="Bhuban Yogi"
        studentId="2530031"
        course="React Development"
      />

      <StudentCard
        name="Hukum Chand"
        studentId="2530039"
        course="React Development"
      />

    </div>
  );
}

export default PropsPage;