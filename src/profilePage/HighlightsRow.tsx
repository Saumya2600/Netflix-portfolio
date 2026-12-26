import React from 'react';
import { motion } from 'motion/react';
import './HighlightsRow.css';
import SpringRow from '../components/SpringRow';
import { SPRINGS } from '../motion/tokens';

interface Highlight {
  title: string;
  outcome: string;
  tag: string;
}

// Each point comes from the resume. No new numbers or claims.
const highlights: Highlight[] = [
  {
    tag: 'Davies Ember · Live in production',
    title: 'Payment review that routes itself',
    outcome:
      'AI reads invoices and verification forms, applies business and carrier rules, and sends only exceptions to a person. The Home Health Agency invoice flow is live in production.'
  },
  {
    tag: 'Davies Ember · Configuration-driven',
    title: 'New payment types without new code',
    outcome:
      'The pipeline is configuration-driven, so new document and payment types onboard without a code change.'
  },
  {
    tag: 'Davies Ember · Business owns the rules',
    title: 'Reviewers change rules, not code',
    outcome:
      'Examiners correct outcomes and manage coverage and categorisation rules with version history and rollback, without a code deployment.'
  },
  {
    tag: 'Open source · MCP server',
    title: 'A stock research MCP server, free to use',
    outcome:
      'Sam\'s Market Research Agent is open source and approved in the Official MCP Registry and on Glama. It exposes 11 read-only tools, including check_risk and a full research brief, and is live at market-brief-agent.onrender.com/mcp.'
  },
  {
    tag: 'Graphite · Company-wide',
    title: 'Vessel data the whole company can use',
    outcome:
      'Scoped, built and deployed a company-wide analytics dashboard, plus Python scripts that clean and analyse vessel data, improving data accuracy and operational efficiency.'
  }
];

const HighlightsRow: React.FC = () => {
  return (
    <div className="highlights-row">
      <h2 className="row-title">Top 5 highlights from my work</h2>
      <SpringRow>
        {highlights.map((item, index) => (
          <motion.article
            key={item.title}
            className="highlight-card"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...SPRINGS.base, delay: index * 0.05 }}
          >
            <span className="highlight-rank" aria-hidden="true">
              {index + 1}
            </span>
            <span className="highlight-tag">{item.tag}</span>
            <h3 className="highlight-title">{item.title}</h3>
            <p className="highlight-outcome">{item.outcome}</p>
          </motion.article>
        ))}
      </SpringRow>
    </div>
  );
};

export default HighlightsRow;
