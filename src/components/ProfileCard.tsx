import React from 'react';
import './ProfileCard.css';

interface ProfileCardProps {
  name: string;
  image: string;
  onClick: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ name, image, onClick }) => {
  return (
    <button type="button" className="profile-card" onClick={onClick}>
      <div className="image-container">
        <img src={image} alt="" className="profile-image" />
      </div>
      <span className="profile-name">{name}</span>
    </button>
  );
};

export default ProfileCard;
