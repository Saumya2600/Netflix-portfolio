import React from 'react';
import { trackClick } from '../utils/analytics';
import './ProfileBanner.css';
import PlayButton from '../components/PlayButton';
import MoreInfoButton from '../components/MoreInfoButton';

// Content from the portfolio brief
const bannerData = {
  name: "Saumya Shah",
  headline: "Software engineer with more than 3 years of experience, taking AI automation from ambiguous business problems to production on Azure and AWS.",
  bio: [
    "I am a software engineer based in Halifax, Nova Scotia. I build AI document processing systems for insurance claims work on Azure and AWS, and I work directly with the people who use them.",
    "Before that I built data dashboards, and I hold a Master of Applied Computer Science from Dalhousie University."
  ],
  resumeLink: { url: "/resume.pdf" },
  linkedinLink: "https://www.linkedin.com/in/saum26/"
};

const ProfileBanner: React.FC = () => {
  const handlePlayClick = () => {
    trackClick('resume_click');
    window.open(bannerData.resumeLink.url, '_blank');
  };

  const handleLinkedinClick = () => { 
    window.open(bannerData.linkedinLink, '_blank');
  };

  return (
    <div className="profile-banner">
      <div className="banner-content">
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

      </div>
    </div>
  );
};

export default ProfileBanner;
