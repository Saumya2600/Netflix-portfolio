import React from 'react';
import { motion } from 'motion/react';
import './Certifications.css';
import { SPRINGS } from '../motion/tokens';
import { FaExternalLinkAlt, FaUniversity,FaGoogle,FaLinkedin,FaMicrosoft, FaBrain } from 'react-icons/fa';
import { SiUdemy, SiCoursera, SiIeee } from 'react-icons/si';

// Define the icon mapping directly
const iconData: { [key: string]: JSX.Element } = {
  udemy: <SiUdemy />,
  coursera: <SiCoursera />,
  ieee: <SiIeee />,
  university: <FaUniversity />,
  google: <FaGoogle />,
  linkedin: <FaLinkedin />,
  microsoft: <FaMicrosoft  />,
  anthropic: <FaBrain />,
};

interface Certification {
  title: string;
  issuer: string;
  link?: string;
  iconName: string;
}

// Certifications from the LinkedIn profile. No dates, as requested.
const certifications: Certification[] = [
  {
    title: 'Claude with the Anthropic API',
    issuer: 'Anthropic',
    iconName: 'anthropic',
  },
  {
    title: 'TCPS 2: Panel on Research Ethics',
    issuer: 'Government of Canada',
    iconName: 'university',
  },
  {
    title: 'Microsoft AI Classroom Series',
    issuer: 'Microsoft',
    link: 'https://drive.google.com/file/d/1R3MCp-h--v5q4Ssw0WuaY3rTAce5YYBM/view',
    iconName: 'microsoft',
  },
  {
    title: 'Learning SQL Programming',
    issuer: 'LinkedIn',
    iconName: 'linkedin',
  },
  {
    title: 'Introduction to Data Studio',
    issuer: 'Google',
    iconName: 'google',
  },
  {
    title: 'Machine Learning Pipelines with Azure ML Studio',
    issuer: 'Coursera',
    link: 'https://www.coursera.org/account/accomplishments/certificate/HZ44WL626ASC',
    iconName: 'coursera',
  },
  {
    title: 'Python Basics',
    issuer: 'Coursera',
    link: 'https://www.coursera.org/account/accomplishments/certificate/AFKVPKY7PJY9',
    iconName: 'coursera',
  },
  {
    title: 'Predicting Coronavirus Outbreak in India with AI-ML',
    issuer: 'Edureka',
    link: 'https://drive.google.com/file/d/188Outtxsy9s9JKxeNsrdX82QzcZDQQDZ/view',
    iconName: 'udemy',
  },
  {
    title: 'Machine Learning',
    issuer: 'Coursera',
    link: 'https://www.coursera.org/account/accomplishments/certificate/ESLNB8WWJUCG',
    iconName: 'coursera',
  },
];

const Certifications: React.FC = () => {
  if (certifications.length === 0) return <div>Loading...</div>;

  return (
    <div className="certifications-container page-enter">
      <h1 className="certifications-title">Certifications</h1>
      <div className="certifications-grid">
        {certifications.map((cert, index) => {
          const content = (
            <>
              <div className="certification-content">
                <div className="certification-icon">
                  {iconData[cert.iconName] || <FaUniversity />}
                </div>
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
              </div>
              {cert.link && (
                <div className="certification-link animated-icon">
                  <FaExternalLinkAlt />
                  <span className="visually-hidden">Open certificate</span>
                </div>
              )}
            </>
          );

          const motionProps = {
            className: cert.link ? 'certification-card' : 'certification-card no-link',
            whileHover: { scale: 1.03 },
            whileTap: { scale: 0.97 },
            transition: SPRINGS.base,
          };

          return cert.link ? (
            <motion.a
              key={index}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              {...motionProps}
            >
              {content}
            </motion.a>
          ) : (
            <motion.div key={index} {...motionProps}>
              {content}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Certifications;
