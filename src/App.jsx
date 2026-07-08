import React from 'react';
import './style.css'; 

function App() {
  return (
   <> <div className="profile-container">
      <div className="profile-card">
        {/* Filhal humne online placeholder image ka link daal diya hai */}
        <img 
          src="https://i.pinimg.com/originals/c6/c4/1a/c6c41a4ef8029804342bd9771efcc4d9.jpg" 
          alt="Profile" 
          className="profile-image" 
        />

        <h1 className="name">Alisha Husnain</h1>

        <p className="bio">
          Hello! My name is Alisha. I am a beginner Frontend Developer 
          currently learning React.js. I enjoy creating beautiful, 
          responsive, and user-friendly websites.
        </p>

        <h2>My Skills</h2>

        <ul className="skills-list">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React.js</li>
          <li>Tailwind.css</li>
          <li>Bootstrap</li>
          <li>Git or Github</li>
        </ul>
      </div>
    </div>
    </>
  );
}

export default App;