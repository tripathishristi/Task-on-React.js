import "./App.css"; 
import React from "react";
const ProfileCard = ({ name, role, description, image, social }) => {
  return (
    
    <div className="profile-card">
      <h1>Profile Card</h1>
      <img src={image} alt={`${name}'s profile`} className="profile-image" />
      <h2 className="profile-name">{name}</h2>
      <p className="profile-role">{role}</p>
      <p className="profile-description">{description}</p>
      <div className="profile-social">
        {social?.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            {link.icon}
          </a>
        ))}
      </div>
    </div>
  );
};

export default ProfileCard;









