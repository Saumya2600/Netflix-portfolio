import React from 'react';
import './ProfileBanner.css';
import PlayButton from '../components/PlayButton';
import MoreInfoButton from '../components/MoreInfoButton';

// Content from the portfolio brief
const bannerData = {
  name: "Saumya Shah",
  experience: "3+ years of experience",
  headline: "Software engineer who takes AI automation from ambiguous business problems to production on Azure and AWS.",
  bio: [
    "I am a software engineer based in Halifax, Nova Scotia. I build AI document processing systems for insurance claims work on Azure and AWS, and I work directly with the people who use them.",
    "Before that I built data dashboards, and I hold a Master of Applied Computer Science from Dalhousie University."
  ],
  resumeLink: { url: "https://drive.google.com/file/d/1UZ4VzHw8aFEtw0rj-faE1V6ITxIbwd-8/view?usp=drive_link" },
  linkedinLink: "https://www.linkedin.com/in/saum26/",
  githubLink: "https://github.com/Saumya2600",
  email: "shahsaumya261@gmail.com"
};

const ProfileBanner: React.FC = () => {
  const handlePlayClick = () => {
    window.open(bannerData.resumeLink.url, '_blank');
  };

  const handleLinkedinClick = () => { 
    window.open(bannerData.linkedinLink, '_blank');
  };

  return (
    <div className="profile-banner">
      <div className="banner-content">
        <p className="banner-experience">{bannerData.experience}</p>
        <h1 className="banner-headline" id='headline'>{bannerData.name}</h1>
        <p className="banner-tagline">{bannerData.headline}</p>

        <div className="banner-description">
          {bannerData.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="banner-buttons">
          <PlayButton onClick={handlePlayClick} label="Resume" />
          <MoreInfoButton onClick={handleLinkedinClick} label="LinkedIn" />
        </div>

        <div className="banner-links">
          <a href={`mailto:${bannerData.email}`}>{bannerData.email}</a>
          <a href={bannerData.githubLink} target="_blank" rel="noopener noreferrer">github.com/Saumya2600</a>
        </div>
      </div>
    </div>
  );
};

export default ProfileBanner;
