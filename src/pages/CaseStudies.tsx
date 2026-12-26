import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { trackClick } from '../utils/analytics';
import { FaCopy, FaCheck, FaFilePdf } from 'react-icons/fa';
import './CaseStudies.css';
import { SPRINGS } from '../motion/tokens';
import lhArchitecture from '../images/lh-architecture.svg';
import mcpArchitecture from '../images/mcp-architecture.svg';

interface CaseMedia {
  type: 'image' | 'video';
  src: string;
  alt: string;
  caption: string;
  poster?: string;
}

interface CaseConnect {
  url: string;
  steps: string[];
  prompt: string;
  note: string;
}

interface CaseStudy {
  slug: string;
  pdf: string;
  tag: string;
  title: string;
  problem: string;
  decision: string;
  result: string;
  media?: CaseMedia[];
  connect?: CaseConnect;
  checks?: string[];
}

// All facts come from the resume, the portfolio brief and the live MCP server.
const studies: CaseStudy[] = [
  {
    slug: 'lh-payment-automation',
    pdf: '/case-studies/lh-payment-automation.pdf',
    tag: 'Davies Ember Inc. · Live in production',
    title: 'L&H Payment Automation',
    problem:
      'Insurance invoices and verification forms arrived in mixed formats. Every case needed checks against business and carrier rules before payment, and a person had to look at the unclear ones.',
    decision:
      'I kept one fixed decision order: Fallout, Human Review, Mandatory Review, Pay. Confidence scoring sends only exceptions to a person, and each decision keeps an auditable reason event. The pipeline is configuration-driven, so a new payment type does not need new code.',
    result:
      'The Home Health Agency invoice flow is live in production. Reviewers see why each case got its decision, and new document and payment types onboard through configuration.',
    media: [
      {
        type: 'image',
        src: lhArchitecture,
        alt: 'Architecture diagram: documents go through Event Grid, Durable Functions and Document Intelligence, then GPT-4.1, validation and rules, and a fixed decision order. Cosmos DB stores reason events, a reviewer portal serves examiners, and Terraform and CI/CD run operations.',
        caption: 'How the pieces fit: ingest, decide, then review and operate.'
      }
    ]
  },
  {
    slug: 'mcp-server',
    pdf: '/case-studies/mcp-server.pdf',
    tag: 'Open source · MCP server · Live',
    title: "Sam's Market Research Agent",
    problem:
      'AI assistants can read stock data, but many tools need an API key and some can place orders. A research tool should not be able to trade.',
    decision:
      'Eleven read-only tools, no order tool and no API key. Data comes from free Alpaca and Yahoo Finance. get_research_brief returns one stock in one call, with a data score from 0 to 100. The score is a data score, not a prediction and not a buy signal.',
    result:
      'Live at market-brief-agent.onrender.com/mcp. Listed in the Official MCP Registry as version 1.1.0, on mcpservers.org and on Glama. The Stock Research Bot answers its read-only /ask questions through this server.',
    checks: [
      'check_mcp.py starts the server, lists the tools and calls several of them. It passes 17 of 17 checks.',
      'The live health page returns 11 tools.',
      'In Claude, the custom connector called get_market_regime and get_quote, and Claude wrote the answer.'
    ],
    connect: {
      url: 'https://market-brief-agent.onrender.com/mcp',
      steps: [
        'Claude: Plugins → Add → Add custom connector. Paste the URL.',
        'Grok: grok.com/connectors → New Connector → Custom. Paste the URL.',
        'Gemini: Connected Apps. Add the URL.'
      ],
      prompt: 'Get the market regime and a quote for AMD.',
      note: 'No API key. Read-only, with no order tool, and not financial advice. After a quiet period, the first call can take up to 50 seconds.'
    },
    media: [
      {
        type: 'video',
        src: '/videos/mcp-demo.mp4',
        poster: '/videos/mcp-demo-poster.jpg',
        alt: 'Short demo of the live MCP server: a tools/list call returns 11 read-only tools, then get_research_brief returns a real NVDA snapshot with market regime, price, RSI and a data score.',
        caption: 'Demo: real calls to the live server (snapshot from 26 December 2026).'
      },
      {
        type: 'image',
        src: mcpArchitecture,
        alt: 'Architecture diagram: an AI assistant calls the read-only MCP server. The server reads free data from Alpaca and Yahoo Finance. The Stock Research Bot also uses the server. The server has 11 read-only tools, no order tool and no API key.',
        caption: 'How the pieces fit: one read-only server between the assistant and the data.'
      }
    ]
  },
  {
    slug: 'stock-research-bot',
    pdf: '/case-studies/stock-research-bot.pdf',
    tag: "Side project · Sam's Stock Research Bot",
    title: 'A paper-trading bot that shows its reasons',
    problem:
      'A trading bot must show why it did something. An AI-written number that reaches an order can cost money.',
    decision:
      'Five signal sources grade each candidate, and every AI-written price is clamped to real market data with an arithmetic fallback. The bot API has POST /ask: a read-only explainer with no order tools. It runs at $0 per month with a three-step data fallback so the dashboard never goes blank.',
    result:
      'Qualifying trades go to an Alpaca paper account. Every decision and every rejection shows in a dashboard with its reason, and the check_risk view uses the bot\'s regime limits.'
  },
  {
    slug: 'autosq',
    pdf: '/case-studies/autosq.pdf',
    tag: 'Davies Ember Inc. · AutoSQ',
    title: 'Security questionnaires answered from approved answers',
    problem:
      'Security questionnaires were answered by hand. Each question needed a grounded answer from approved company material, and reviewers had to know what to check.',
    decision:
      'Amazon Bedrock (Claude 3.5 Sonnet and Claude 3 Haiku) with a Knowledge Base RAG flow, and a confidence score on each answer. Questions shard across models in parallel with timeout guards and fallbacks for Bedrock outages. A pandas pipeline reads messy Excel, CSV and PDF questionnaires.',
    result:
      'A serverless AWS platform behind Azure AD SSO. Reviewers know which answers to double-check, and reusable Terraform modules plus GitHub Actions CI/CD carry the deploys.'
  },
  {
    slug: 'schema-automapper',
    pdf: '/case-studies/schema-automapper.pdf',
    tag: 'Davies Ember Inc. · Schema Automapper',
    title: 'Insurance schemas mapped with a person in the loop',
    problem:
      'Insurance source schemas had to be mapped to one standard target model, column by column, for data and analytics teams.',
    decision:
      'Reviewers approve or reject each AI-suggested mapping with notes, guided by a confidence score. The pipeline is event-driven on AWS (S3 upload, Lambda parsing, DynamoDB, Step Functions). Sign-up is limited to company domains, with encrypted buckets and least-privilege IAM.',
    result:
      'A full-stack serverless platform with Cognito auth, drag-and-drop upload, an editable schema grid, a mapping wizard and live job progress with retry.'
  }
];

const DemoVideo: React.FC<{ media: CaseMedia }> = ({ media }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      video.play().catch(() => {
        // Browser blocked autoplay. The controls let the user start it.
      });
    }
  }, []);

  return (
    <video
      ref={videoRef}
      className="case-study-video"
      muted
      loop
      playsInline
      controls
      preload="metadata"
      poster={media.poster}
      aria-label={media.alt}
    >
      <source src={media.src} type="video/mp4" />
      Your browser does not support this video.
    </video>
  );
};

// One-line setup for the live MCP server. Same steps as the project README.
const McpConnect: React.FC<{ connect: CaseConnect }> = ({ connect }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(connect.url);
      trackClick('mcp_copy_url');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked. The URL stays visible and can be selected by hand.
    }
  };

  return (
    <div className="case-connect">
      <span className="case-connect-label">Try it now · no API key</span>
      <div className="case-connect-row">
        <code>{connect.url}</code>
        <button type="button" className="case-connect-copy" onClick={copy}>
          {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy URL'}
        </button>
      </div>
      <p className="case-connect-status" role="status" aria-live="polite">
        {copied ? 'URL copied to your clipboard.' : ''}
      </p>
      <ol className="case-connect-steps">
        {connect.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p className="case-connect-prompt">Then ask: “{connect.prompt}”</p>
      <p className="case-connect-note">{connect.note}</p>
    </div>
  );
};

const CaseStudies: React.FC = () => {
  const { hash } = useLocation();

  // Open a study from a home page card, for example /projects#case-mcp-server.
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <section className="case-studies" aria-labelledby="case-studies-heading">
      <div className="case-studies-head">
        <h2 id="case-studies-heading">Case studies</h2>
        <p>The problem, the call I made, and what came out of it.</p>
      </div>
      <div className="case-studies-list">
        {studies.map((study, index) => (
          <motion.article
            key={study.title}
            id={`case-${study.slug}`}
            className={`case-study ${study.media ? 'has-media' : 'text-only'}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ ...SPRINGS.base, delay: index * 0.04 }}
          >
            <div className="case-study-copy">
              <span className="case-study-tag">{study.tag}</span>
              <h3>{study.title}</h3>
              <dl>
                <div>
                  <dt>Problem</dt>
                  <dd>{study.problem}</dd>
                </div>
                <div>
                  <dt>Decision</dt>
                  <dd>{study.decision}</dd>
                </div>
                <div className="case-result">
                  <dt>Result</dt>
                  <dd>{study.result}</dd>
                </div>
              </dl>
              <a
                className="case-pdf"
                href={study.pdf}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClick('case_pdf_download', { study: study.title })}
              >
                <FaFilePdf aria-hidden="true" /> Download one-page PDF
              </a>
              {study.checks && (
                <div className="case-checks">
                  <span className="case-checks-label">How I tested it</span>
                  <ul>
                    {study.checks.map((check) => (
                      <li key={check}>{check}</li>
                    ))}
                  </ul>
                </div>
              )}
              {study.connect && <McpConnect connect={study.connect} />}
            </div>
            {study.media && (
              <div className="case-study-media">
                {study.media.map((media) => (
                  <figure key={media.src}>
                    {media.type === 'video' ? (
                      <DemoVideo media={media} />
                    ) : (
                      <img src={media.src} alt={media.alt} loading="lazy" decoding="async" />
                    )}
                    <figcaption>{media.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
