import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AskMyWork.css';
import { trackClick } from '../utils/analytics';

interface AskLink {
  label: string;
  to: string;
}

interface AskEntry {
  id: string;
  keywords: string[];
  answer: string;
  links: AskLink[];
}

// Every answer uses facts from the resume, the portfolio brief and the MCP server README.
// This is a lookup, not a language model, so the answer cannot make up a fact.
const entries: AskEntry[] = [
  {
    id: 'experience',
    keywords: ['experience', 'work', 'job', 'jobs', 'company', 'companies', 'employer', 'career', 'role', 'worked', 'working', 'years', 'background', 'history', 'profile', 'about'],
    answer:
      'Software engineer with more than 3 years of experience, taking AI automation from ambiguous business problems to production on Azure and AWS. I work at Davies Ember Inc. as a Gen AI Associate Developer (since May 2025). Before that I was a Data Integration Specialist at Graphite Innovation & Technology, and an Associate Software Engineer at Accenture.',
    links: [{ label: 'Work experience and timeline', to: '/work-experience' }]
  },
  {
    id: 'skills',
    keywords: ['skills', 'skill', 'tech', 'stack', 'technologies', 'tools', 'languages', 'python', 'typescript', 'react', 'aws', 'azure', 'terraform', 'cloud'],
    answer:
      'I work with Python, TypeScript and React on Azure and AWS. That includes Azure Durable Functions, Azure Document Intelligence, AWS Lambda, Step Functions, DynamoDB, Amazon Bedrock, Terraform and CI/CD.',
    links: [{ label: 'Skills', to: '/skills' }]
  },
  {
    id: 'mcp',
    keywords: ['mcp', 'model context protocol', 'market research', 'research agent', 'stock research', 'market brief', 'registry', 'glama', 'onrender'],
    answer:
      "Sam's Market Research Agent is a free, read-only MCP server. It exposes 11 read-only tools, has no order tool and needs no API key. The data comes from free Alpaca and Yahoo Finance. It is live at market-brief-agent.onrender.com/mcp and listed in the Official MCP Registry.",
    links: [
      { label: 'MCP case study', to: '/projects#case-mcp-server' },
      { label: 'Code on GitHub', to: 'https://github.com/Saumya2600/market-brief-agent' }
    ]
  },
  {
    id: 'payment',
    keywords: ['payment', 'payments', 'invoice', 'invoices', 'insurance', 'l&h', 'lh', 'claims', 'forms', 'documents', 'automation', 'davies', 'ember', 'exceptions'],
    answer:
      'L&H Payment Automation is an Azure platform that reads insurance invoices and verification forms, validates them and applies business and carrier rules. One fixed decision order (Fallout, Human Review, Mandatory Review, Pay) routes each case. The Home Health Agency invoice flow is live in production.',
    links: [{ label: 'L&H Payment Automation case study', to: '/projects#case-lh-payment-automation' }]
  },
  {
    id: 'bot',
    keywords: ['stock', 'trading', 'trade', 'trades', 'bot', 'paper', 'alpaca', 'prices', 'price', 'signals', 'candidates', 'paper-trading'],
    answer:
      "Sam's Stock Research Bot scans the US market from five signal sources, grades each candidate with an AI model and places qualifying trades on an Alpaca paper account. Every AI-written price is clamped to real market data, and every decision and rejection shows its reason in a dashboard.",
    links: [
      { label: 'Stock Research Bot case study', to: '/projects#case-stock-research-bot' },
      { label: 'Code on GitHub', to: 'https://github.com/Saumya2600/Stock-Trading-Bot' }
    ]
  },
  {
    id: 'autosq',
    keywords: ['autosq', 'questionnaire', 'questionnaires', 'security', 'rag', 'retrieval', 'bedrock', 'confidence'],
    answer:
      'AutoSQ answers security questionnaires with retrieval-augmented AI on AWS. It uses Amazon Bedrock (Claude 3.5 Sonnet and Claude 3 Haiku) with a Knowledge Base RAG flow, and a confidence score on each answer so reviewers know which ones to double-check.',
    links: [{ label: 'AutoSQ case study', to: '/projects#case-autosq' }]
  },
  {
    id: 'schema',
    keywords: ['schema', 'schemas', 'mapping', 'mappings', 'automapper', 'column', 'columns', 'target', 'cognito', 'wizard'],
    answer:
      'Schema Automapper maps insurance source schemas to one standard target model. Reviewers approve or reject each AI-suggested mapping with notes, guided by a confidence score. It is a serverless AWS platform with Cognito auth, Step Functions and live job progress.',
    links: [{ label: 'Schema Automapper case study', to: '/projects#case-schema-automapper' }]
  },
  {
    id: 'safety',
    keywords: ['safe', 'safety', 'guardrails', 'guardrail', 'human', 'review', 'reviewers', 'audit', 'auditable', 'reason', 'read-only', 'read only', 'trust', 'risk', 'explain', 'explainer', 'clamped'],
    answer:
      'My rule: let AI read, rank and draft, and keep the decision behind a person or a check. Exceptions go to human review. Reviewers change rules, with version history and rollback, not code. Every decision keeps an auditable reason event. AI-written prices are clamped to real market data before they can reach an order.',
    links: [
      { label: 'Read the post: How I keep AI safe in production', to: '/blogs/ai-safety-in-production' }
    ]
  },
  {
    id: 'resume',
    keywords: ['resume', 'cv', 'pdf'],
    answer: 'You can open the resume as a PDF. It has my experience, projects, skills and education.',
    links: [{ label: 'Open the resume (PDF)', to: '/resume.pdf' }]
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'mail', 'reach', 'linkedin', 'phone', 'call', 'message', 'coffee', 'connect', 'hire'],
    answer:
      'Email: shahsaumya261@gmail.com. Phone: +1 902-993-0448. LinkedIn: linkedin.com/in/saum26. GitHub: github.com/Saumya2600.',
    links: [
      { label: 'Contact page', to: '/contact-me' },
      { label: 'LinkedIn', to: 'https://www.linkedin.com/in/saum26/' }
    ]
  },
  {
    id: 'education',
    keywords: ['education', 'degree', 'university', 'dalhousie', 'master', 'bachelor', 'study', 'studied', 'school', 'college', 'gpa', 'indus', 'coursework'],
    answer:
      'I hold a Master of Applied Computer Science from Dalhousie University in Halifax, Nova Scotia (Jan 2023 to Apr 2024, GPA 3.78/4.30). Before that, a Bachelor of Computer Engineering from Indus University, Ahmedabad (2017 to 2021, CGPA 9.54/10.00).',
    links: [{ label: 'Work experience and education timeline', to: '/work-experience' }]
  },
  {
    id: 'location',
    keywords: ['location', 'located', 'based', 'city', 'halifax', 'nova', 'scotia', 'canada', 'live'],
    answer: 'I am based in Halifax, Nova Scotia, Canada.',
    links: [{ label: 'Contact page', to: '/contact-me' }]
  },
  {
    id: 'opensource',
    keywords: ['open source', 'opensource', 'github', 'code', 'repo', 'repos', 'repository', 'repositories'],
    answer:
      "Two side projects are open source on GitHub: Sam's Market Research Agent (the read-only MCP server) and Sam's Stock Research Bot.",
    links: [
      { label: "Market Research Agent on GitHub", to: 'https://github.com/Saumya2600/market-brief-agent' },
      { label: 'Stock-Trading-Bot on GitHub', to: 'https://github.com/Saumya2600/Stock-Trading-Bot' }
    ]
  },
  {
    id: 'certifications',
    keywords: ['certification', 'certifications', 'certificate', 'certificates', 'certified', 'badge', 'badges'],
    answer: 'My certifications are listed on the Certifications page.',
    links: [{ label: 'Certifications', to: '/certifications' }]
  },
  {
    id: 'projects',
    keywords: ['project', 'projects', 'case study', 'case studies', 'portfolio', 'built', 'build', 'demo', 'diagram', 'diagrams'],
    answer:
      'The Projects page has seven project cards and five detailed case studies with architecture diagrams and a demo video. A good start: L&H Payment Automation, Sam\'s Market Research Agent and the Stock Research Bot.',
    links: [{ label: 'Projects and case studies', to: '/projects' }]
  }
];

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'do', 'does', 'did', 'you', 'your', 'i', 'me', 'my', 'we',
  'what', 'whats', 'how', 'where', 'when', 'who', 'why', 'can', 'could', 'would', 'should', 'please',
  'tell', 'about', 'of', 'to', 'in', 'on', 'for', 'and', 'or', 'with', 'have', 'has', 'had', 'it', 'this',
  'that', 'there', 'any', 'some', 'show', 'see', 'get', 'give', 'more', 'much', 'many', 's', 't', 'find'
]);

const tokenize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9&+ -]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word));

const findAnswer = (question: string): AskEntry | null => {
  const text = question.toLowerCase();
  const words = tokenize(question);
  let best: AskEntry | null = null;
  let bestScore = 0;

  entries.forEach((entry) => {
    let score = 0;
    entry.keywords.forEach((keyword) => {
      if (keyword.includes(' ')) {
        if (text.includes(keyword)) score += 3;
      } else if (words.includes(keyword)) {
        score += 2;
      } else if (keyword.length >= 4 && words.some((word) => word.startsWith(keyword))) {
        score += 1;
      }
    });
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  });

  return best;
};

const suggestions = [
  'What is the MCP server?',
  'Where have you worked?',
  'How do I keep AI safe?',
  'Can I see your resume?',
  'How do I contact you?'
];

interface Asked {
  question: string;
  entry: AskEntry | null;
}

const AskMyWork: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [asked, setAsked] = useState<Asked | null>(null);

  const ask = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const entry = findAnswer(clean);
    setQuestion(clean);
    setAsked({ question: clean, entry });
    trackClick('ask_my_work', { matched: entry ? entry.id : 'none' });
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    ask(question);
  };

  return (
    <section className="ask-row" aria-labelledby="ask-heading">
      <h2 className="row-title" id="ask-heading">
        Ask my work
      </h2>
      <p className="ask-sub">
        Type a question. Answers come from my resume and this site. Each answer links to the proof.
      </p>
      <form className="ask-form" onSubmit={submit}>
        <input
          type="text"
          className="ask-input"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Try: What is the MCP server?"
          aria-label="Ask a question about Saumya's work"
          maxLength={120}
        />
        <button type="submit" className="ask-button">
          Ask
        </button>
      </form>
      <div className="ask-chips">
        {suggestions.map((item) => (
          <button type="button" key={item} className="ask-chip" onClick={() => ask(item)}>
            {item}
          </button>
        ))}
      </div>
      {asked && (
        <div className="ask-answer" role="status" aria-live="polite">
          <span className="ask-answer-q">You asked: {asked.question}</span>
          {asked.entry ? (
            <>
              <p className="ask-answer-text">{asked.entry.answer}</p>
              <div className="ask-proof">
                {asked.entry.links.map((link) =>
                  link.to.startsWith('http') || link.to.endsWith('.pdf') ? (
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
            </>
          ) : (
            <>
              <p className="ask-answer-text">
                I do not have an answer for that yet. Try one of the questions above, or open the
                Projects page.
              </p>
              <div className="ask-proof">
                <Link to="/projects">Projects and case studies</Link>
                <Link to="/contact-me">Contact me</Link>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
};

export default AskMyWork;
