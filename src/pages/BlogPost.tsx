import React from 'react';
import { Link } from 'react-router-dom';
import './BlogPost.css';

interface PostSection {
  heading: string;
  paragraphs: string[];
  proof?: { label: string; to: string }[];
}

// All facts come from the resume, the portfolio brief and the MCP server README.
const sections: PostSection[] = [
  {
    heading: 'Let a person own the exceptions',
    paragraphs: [
      'On the L&H Payment Automation platform at Davies Ember, every insurance invoice and verification form follows one fixed decision order: Fallout, Human Review, Mandatory Review, Pay. Confidence scoring sends only the unclear cases to a person. Clear cases move on by themselves.',
      'The same idea runs in two other tools. In AutoSQ, each answer from the Bedrock knowledge base carries a confidence score, so a reviewer knows which answers to double-check. In Schema Automapper, reviewers approve or reject each AI-suggested mapping and add notes.'
    ],
    proof: [
      { label: 'L&H Payment Automation case study', to: '/projects#case-lh-payment-automation' },
      { label: 'AutoSQ case study', to: '/projects#case-autosq' },
      { label: 'Schema Automapper case study', to: '/projects#case-schema-automapper' }
    ]
  },
  {
    heading: 'Let the business change rules, not code',
    paragraphs: [
      'The payment pipeline is configuration-driven. A new document or payment type onboards without a code change. Examiners correct outcomes and manage coverage and categorisation rules themselves. Each rule change keeps version history and rollback, and no deploy is needed.',
      'Rules belong to the people who know the business. Code belongs to the engineers.'
    ],
    proof: [{ label: 'L&H Payment Automation case study', to: '/projects#case-lh-payment-automation' }]
  },
  {
    heading: 'Keep a reason for every decision',
    paragraphs: [
      'When AI routes a case, the reviewer must see why. Every decision stores an auditable reason event, so a person can check the input, the rule and the result.',
      'In my Stock Research Bot, every trade decision and every rejection shows in a dashboard with its reason.'
    ],
    proof: [{ label: 'Stock Research Bot case study', to: '/projects#case-stock-research-bot' }]
  },
  {
    heading: 'Check AI numbers before they act',
    paragraphs: [
      'An AI-written number can look right and still be wrong. In the Stock Research Bot, every AI-written price is clamped to real market data, with an arithmetic fallback. A bad model output cannot become an order price.',
      'The explainer endpoint POST /ask has read-only tools and no order tools. It can explain the bot. It cannot trade for it.'
    ],
    proof: [{ label: 'Stock Research Bot case study', to: '/projects#case-stock-research-bot' }]
  },
  {
    heading: 'Make research tools read-only by default',
    paragraphs: [
      'My open source MCP server, Sam\'s Market Research Agent, gives AI assistants 11 read-only tools for stock research. There is no order tool and no API key. The data comes from free Alpaca and Yahoo Finance.',
      'Its score from 0 to 100 is a data score. It is not a prediction and not a buy signal. Every answer ends with "Not financial advice." check_mcp.py passes 17 of 17 checks, and the server is listed in the Official MCP Registry.'
    ],
    proof: [
      { label: 'MCP server case study', to: '/projects#case-mcp-server' },
      { label: 'View the code on GitHub', to: 'https://github.com/Saumya2600/market-brief-agent' }
    ]
  }
];

const BlogPost: React.FC = () => {
  return (
    <article className="blog-post page-enter">
      <div className="blog-post-inner">
        <Link to="/blogs" className="blog-post-back">
          Back to blogs
        </Link>
        <span className="blog-post-tag">Production AI · My writing</span>
        <h1>How I keep AI safe in production</h1>
        <p className="blog-post-lead">
          AI can read a document, answer a question or grade a stock. It can also be wrong. In my
          work, a wrong answer can hold up a payment, fail a security review or put a bad price on
          an order. These are the rules I use to keep AI safe in production.
        </p>

        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.proof && (
              <div className="blog-post-proof">
                {section.proof.map((link) =>
                  link.to.startsWith('http') ? (
                    <a key={link.label} href={link.to} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  ) : (
                    <Link key={link.label} to={link.to}>
                      {link.label}
                    </Link>
                  )
                )}
              </div>
            )}
          </section>
        ))}

        <div className="blog-post-footer">
          <h2>The rule is simple</h2>
          <p>
            Let AI read, rank and draft. Keep the decision, the rules and the money behind a person
            or a check.
          </p>
          <p>
            Want the full stories? The <Link to="/projects">case studies on the Projects page</Link>{' '}
            show the problem, the call I made and the result for each system.
          </p>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;
