import profilePhoto from './assets/Untitled design.jpg';
function Profile() {
  return (
    <div className="page-content">
      <h2>Profile</h2>
      <img 
        src={profilePhoto} 
        alt="Fathimathu Rusfida" 
        className="profile-photo"
      />
      <h3>Projects</h3>
      <ul>
        <li>RBAC MERN Application (2025) - Built a full-stack RBAC app with JWT authentication, role-based permissions, CRUD posts, and Dockerized deployment.</li>
        <li>Research Paper on AQI Prediction using Machine Learning (2024) - Built regression models to analyze air quality trends; Ongoing, not yet published.</li>
        <li>Train Bridge Security System (2024) - Designed a physics-based model for object detection in train bridge security.</li>
        <li>Automatic Doorbell System (2024) - Designed motion-based system for automated alerts.</li>
      </ul>

      <h3>Internships / Experience</h3>
      <ul>
        <li>AVITA Inc. - AI Intern (April 2025 - May 2025): Contributed to Customer Satisfaction Evaluator AI using ML models, Python, PyTorch and data analysis.</li>
        <li>THANAL & VANIMAL PANCHAYATH - Social Internship (May 2024 - Jul 2024): Assisted in community project execution and reporting.</li>
      </ul>
    </div>
  );
}

export default Profile;