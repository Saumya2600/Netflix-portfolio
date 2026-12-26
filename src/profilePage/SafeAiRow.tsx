import React from 'react';
import { motion } from 'motion/react';
import './SafeAiRow.css';
import { SPRINGS } from '../motion/tokens';

interface Practice {
  kicker: string;
  title: string;
  detail: string;
}

// Each point comes from the resume. No new numbers or claims.
const practices: Practice[] = [
  {
    kicker: 'Human review',
    title: 'Exceptions go to a person first',
    detail:
      'Confidence scoring sends only the cases that need a person to human review. Clear cases move on by themselves.'
  },
  {
    kicker: 'Business owns the rules',
    title: 'Reviewers change rules, not code',
    detail:
      'Examiners correct outcomes and manage coverage and categorisation rules with version history and rollback. No code deployment is needed.'
  },
  {
    kicker: 'Audit trail',
    title: 'Every decision keeps its reason',
    detail:
      'Each decision stores an auditable reason event, so a reviewer can see why the system chose that outcome.'
  },
  {
    kicker: 'Guardrails on AI output',
    title: 'AI numbers are checked before they act',
    detail:
      'In Sam\'s Stock Research Bot, every AI-written price is clamped to real market data before it can reach an order. The AI explainer has read-only tools and no order tools.'
  }
];

const SafeAiRow: React.FC = () => {
  return (
    <div className="safe-ai-row">
      <h2 className="row-title">How I keep AI safe in production</h2>
      <div className="safe-ai-grid">
        {practices.map((item, index) => (
          <motion.article
            key={item.title}
            className="safe-ai-card"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...SPRINGS.base, delay: index * 0.05 }}
          >
            <span className="safe-ai-kicker">{item.kicker}</span>
            <h3 className="safe-ai-title">{item.title}</h3>
            <p className="safe-ai-detail">{item.detail}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default SafeAiRow;
