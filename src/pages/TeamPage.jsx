import bhuvan from "../assets/bhuvan.jpg";
import hukum from "../assets/hukum.jpg";

function TeamPage() {
  return (
    <div className="container">

      <h1>Project Team Members</h1>

      <div className="team-container">

        <div className="team-card">

          <img
            src={bhuvan}
            alt="Bhuban Yogi"
            className="team-image"
          />

          <h2>Bhuban Yogi</h2>

          <p>
            <strong>Student ID:</strong> 2530031
          </p>

        </div>

        <div className="team-card">

          <img
            src={hukum}
            alt="Hukum Chand"
            className="team-image"
          />

          <h2>Hukum Chand</h2>

          <p>
            <strong>Student ID:</strong> 2530039
          </p>

        </div>

      </div>

    </div>
  );
}

export default TeamPage;