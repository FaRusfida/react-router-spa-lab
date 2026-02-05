import ProfilePic from './assets/Untitled design.jpg';

function Profile() {
  return (
    <div className="card">
      {/* Side by side: photo left, name + contact right */}
      <div className="profile-header">
        <img
          src={ProfilePic}
          alt="Fathimathu Rusfida"
          className="profile-photo"
        />
        <div className="profile-info">
          <h1>Fathimathu Rusfida</h1>
          <p className="contact">
            • fathimathu.rusfida@gmail.com •
            <a
              href="https://www.linkedin.com/in/fathimathu-rusfida-1a5646286"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </p>
        </div>
      </div>

      <h2>Objective</h2>
      <p>
        Aspiring AI & Machine Learning Engineer and 3rd-year B.E (CSE — AI & ML) student at Chandigarh University (graduating 2027), seeking internships in Software Engineering and ML/AI. Skilled in Python, C++, SQL, and PyTorch, with hands-on project experience in predictive modeling and system design.
      </p>

      <h2>Projects</h2>
      <ul>
        <li>
          RBAC MERN Application (2025) — Built a full-stack RBAC app with JWT authentication, role-based permissions, CRUD posts, and Dockerized deployment.
        </li>
        <li>
          Research Paper on AQI Prediction using Machine Learning (2024) — Built regression models to analyze air quality trends; Ongoing, not yet published.
        </li>
        <li>
          Train Bridge Security System (2024) — Designed a physics-based model for object detection in train bridge security.
        </li>
        <li>
          Automatic Doorbell System (2024) — Designed motion-based system for automated alerts.
        </li>
      </ul>

      <h2>Internship / Experience</h2>
      <p>
        <strong>AVITA Inc. — AI Intern</strong> (April 2025 – May 2025)<br />
        Contributed to Customer Satisfaction Evaluator AI using ML models, Python, PyTorch and data analysis.
      </p>
      <p>
        <strong>THANAL & VANIMAL PANCHAYATH — Social Internship</strong> (May 2024 – Jul 2024)<br />
        Assisted in community project execution and reporting.
      </p>
    </div>
  );
}

export default Profile;