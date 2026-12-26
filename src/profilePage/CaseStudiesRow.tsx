import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import './CaseStudiesRow.css';
import SpringRow from '../components/SpringRow';
import { SPRINGS } from '../motion/tokens';
import { caseSummaries } from '../data/caseStudies';

const MotionLink = motion(Link);

const CaseStudiesRow: React.FC = () => {
  return (
    <div className="case-row">
      <h2 className="row-title">Top 5 case studies</h2>
      <SpringRow>
        {caseSummaries.map((item, index) => (
          <MotionLink
            key={item.slug}
            to={`/projects#case-${item.slug}`}
            className="case-card"
            aria-label={`Case study number ${item.rank}: ${item.title}. Open the full case study.`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ ...SPRINGS.base, delay: index * 0.05 }}
          >
            <span className="case-rank" aria-hidden="true">
              {item.rank}
            </span>
            <span className="case-tag">{item.tag}</span>
            <h3 className="case-title">{item.title}</h3>
            <p className="case-blurb">{item.blurb}</p>
            <span className="case-more" aria-hidden="true">
              Read the case study
            </span>
          </MotionLink>
        ))}
      </SpringRow>
    </div>
  );
};

export default CaseStudiesRow;
