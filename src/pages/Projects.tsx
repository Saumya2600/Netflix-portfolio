import React from 'react';
import { motion } from 'motion/react';
import { trackClick } from '../utils/analytics';
import './Projects.css';
import { SPRINGS } from '../motion/tokens';
import { FaReact, FaNodeJs, FaAws, FaDatabase, FaDocker, FaAngular, FaGithub, FaGitlab, FaGoogle, FaJava, FaJenkins, FaMicrosoft, FaPython, FaVuejs } from 'react-icons/fa';
import { SiRubyonrails,SiVercel, SiMysql,SiPostgresql, SiMongodb, SiMaterialdesign, SiHtml5, SiCss3, SiJquery, SiAwsamplify, SiFirebase, SiTerraform, SiArgo, SiTypescript } from 'react-icons/si';
import { GrDeploy, GrKubernetes } from "react-icons/gr";
import CaseStudies from './CaseStudies';

import vesselTrackingImage from '../images/git-dash.png';
import paymentAutomationImage from '../images/crm.png';
import autoSqImage from '../images/startups.png';
import schemaAutomapperImage from '../images/mystartupequity.png';
import maskWatchImage from '../images/avataar.png';
import tradingBotImage from '../images/stock-bot-dashboard.png';
import marketResearchAgentImage from '../images/market-research-agent.svg';

// Create a type-safe tech icons mapping
const techIcons: Record<string, React.ComponentType> = {
  "React.js": FaReact,
  "React 19": FaReact,
  "React": FaReact,
  "TypeScript": SiTypescript as unknown as React.ComponentType,
  "Python": FaPython,
  "Node.js": FaNodeJs,
  "NodeJS": FaNodeJs,
  "Express.js": FaNodeJs,
  "AWS": FaAws,
  "AWS Lambda": FaAws,
  "AWS S3": FaAws,
  "S3": FaAws,
  "API Gateway": FaAws,
  "DynamoDB": FaAws,
  "Amazon Bedrock": FaAws,
  "Step Functions": FaAws,
  "Cognito": FaAws,
  "Rekognition": FaAws,
  "SNS": FaAws,
  "EventBridge": FaAws,
  "Azure": FaMicrosoft,
  "Azure Functions": FaMicrosoft,
  "Azure Durable Functions": FaMicrosoft,
  "Azure Document Intelligence": FaMicrosoft,
  "Cosmos DB": FaMicrosoft,
  "Service Bus": FaMicrosoft,
  "Event Grid": FaMicrosoft,
  "API Management": FaMicrosoft,
  "GPT-4.1": FaMicrosoft,
  "Terraform": SiTerraform as unknown as React.ComponentType,
  "GitHub Actions": FaGithub,
  "Docker": FaDocker,
  "Vercel": SiVercel,
  "SQL": SiMysql,
  "PostgreSQL": SiPostgresql,
  "MongoDB": SiMongodb,
  "MySQL": SiMysql,
  "Ruby On Rails": SiRubyonrails,
  "Material UI": SiMaterialdesign,
  "HTML5": SiHtml5,
  "CSS3": SiCss3,
  "jQuery": SiJquery,
  "AWS-ECS": SiAwsamplify,
  'Lambda': FaAws,
  'ECS': FaAws,
  'Jenkins': FaJenkins,
  'GraphQL': FaDatabase,
  'CI/CD': FaGitlab,
  'GitLab': FaGitlab,
  'GitHub': FaGithub,
  'Heroku': GrDeploy,
  'Netlify': GrDeploy,
  'Firebase': SiFirebase,
  'GCP': FaGoogle,
  'Kubernetes': GrKubernetes,
  'ArgoCD': SiArgo,
  'Java': FaJava,
  'Spring Boot': FaJava,
  'Angular': FaAngular,
  'Vue.js': FaVuejs,
  'Next.js': FaReact,
  'Redux': FaReact,
  'Tailwind CSS': SiCss3,
};

// TechIcon component to properly render icons
const TechIcon: React.FC<{ tech: string }> = ({ tech }) => {
  const IconComponent = techIcons[tech];
  return IconComponent ? <IconComponent /> : <>🔧</>;
};

interface Project {
  title: string;
  description: string;
  techUsed: string;
  result?: string;
  points?: string[];
  tag?: string;
  repo?: string;
  image: { url: string };
}

// Content from the portfolio brief
const projects: Project[] = [
  {
    title: "L&H Payment Automation",
    description: "An Azure platform that reads insurance invoices and verification forms, validates them and applies business rules.",
    techUsed: "Python, Azure Durable Functions, Azure Document Intelligence, GPT-4.1, Cosmos DB, Service Bus, Event Grid, API Management, Terraform, React 19, TypeScript",
    result: "The Home Health Agency invoice flow is live in production.",
    points: [
      "Event-driven, configuration-driven architecture with a fixed decision order: Fallout, Human Review, Mandatory Review, Pay.",
      "Confidence scoring sends only the exceptions to a person, and every decision keeps an auditable reason event.",
      "Infrastructure as code, automated tests and per-document cost tracking on Azure."
    ],
    image: { url: paymentAutomationImage }
  },
  {
    title: "Sam's Stock Research Bot",
    tag: "Side project",
    repo: "https://github.com/Saumya2600/Stock-Trading-Bot",
    description: "Scans the US market from five signal sources, grades each candidate with an AI model, and places qualifying trades on an Alpaca paper account. Every decision, and every rejection, shows in a dashboard with its reason.",
    techUsed: "Python · FastAPI · React 19 · Alpaca API · Google Gemini · Supabase · GitHub Actions",
    points: [
      "Runs at $0 per month on free infrastructure, with a three-step data fallback so the dashboard never goes blank.",
      "Every AI-written price is clamped to real market data, with an arithmetic fallback, so no invented number can reach an order.",
      "The bot API has POST /ask: a read-only explainer that answers questions through the public MCP server and has no order tools.",
      "The check_risk risk view uses the bot's regime limits."
    ],
    image: { url: tradingBotImage }
  },
  {
    title: "Sam's Market Research Agent",
    tag: "Side project",
    repo: "https://github.com/Saumya2600/market-brief-agent",
    description: "A free, read-only stock research MCP server, live at market-brief-agent.onrender.com/mcp. The data comes from free Alpaca and Yahoo Finance.",
    techUsed: "MCP server, Render",
    points: [
      "Exposes 11 read-only tools: market regime, quotes, news, top movers, ticker compare, fundamentals, technicals, sector ranking, a research brief, a watchlist snapshot and check_risk.",
      "get_research_brief returns one stock in one call: regime, price snapshot, fundamentals, technicals, recent news and a data score from 0 to 100. The score is not a prediction or a buy signal.",
      "check_risk returns a read-only risk view for 2 to 10 stocks in one call: sector exposure, high and low price correlations, ATR volatility, distance from the 200-day average and the current regime limits.",
      "Listed in the Official MCP Registry as version 1.1.0, and on mcpservers.org. Kept awake by UptimeRobot."
    ],
    image: { url: marketResearchAgentImage }
  },
  {
    title: "AutoSQ",
    description: "A serverless AWS tool that answers security questionnaires with retrieval-augmented AI.",
    techUsed: "AWS Lambda, API Gateway, DynamoDB, S3, Amazon Bedrock, Python, React 19, TypeScript, Tailwind CSS, Terraform",
    points: [
      "Amazon Bedrock with Claude 3.5 Sonnet and Claude 3 Haiku, a Knowledge Base RAG flow and a confidence score on each answer.",
      "Questions shard across models in parallel, with top-K retrieval, batching, timeout guards and fallbacks for Bedrock outages.",
      "A pandas pipeline reads messy Excel, CSV and PDF questionnaires, detects question columns with header scoring and pattern heuristics.",
      "React 19 and TypeScript frontend behind Azure AD SSO, plus reusable Terraform modules and GitHub Actions CI/CD with OIDC."
    ],
    image: { url: autoSqImage }
  },
  {
    title: "Schema Automapper",
    description: "A serverless app that maps insurance source schemas to a standard target model, with human review of each match.",
    techUsed: "React 19, TypeScript, AWS Lambda, Step Functions, DynamoDB, Cognito, Amazon Bedrock, Terraform",
    points: [
      "Reviewers approve or reject each AI-suggested mapping with notes, guided by a confidence score.",
      "Event-driven pipeline: S3 upload, Lambda parsing of multi-format CSVs, DynamoDB and Step Functions.",
      "React 19 and TypeScript app with Cognito auth, drag-and-drop upload, an editable schema grid, a mapping wizard and live job progress with retry.",
      "Company-domain sign-up only, encrypted buckets and least-privilege IAM. The approach started as a PySpark and Azure OpenAI prototype scored with Levenshtein and an LLM as judge."
    ],
    image: { url: schemaAutomapperImage }
  },
  {
    title: "Vessel Tracking & Sustainability Dashboard",
    description: "A dashboard that tracks coated vessels and calculates the CO2 saved.",
    techUsed: "React.js, Express.js, SQL, AWS S3, Vercel",
    points: [
      "Python scripts clean, process and analyse raw vessel data before it reaches the dashboard.",
      "Automated data workflows, so teams see new vessel data without manual updates."
    ],
    image: { url: vesselTrackingImage }
  },
  {
    title: "Mask Watch",
    description: "A serverless image pipeline that checks whether people in a photo wear face masks.",
    techUsed: "AWS Lambda, Rekognition, Step Functions, S3, SNS, EventBridge, Python",
    image: { url: maskWatchImage }
  }
];

const Projects: React.FC = () => {
  if (projects.length === 0) return <div>No projects available.</div>;

  return (
    <div className="projects-container page-enter">
      <h1 className="projects-title">Projects</h1>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRINGS.base}
          >
            <img src={project.image.url} alt={project.title} className="project-image" loading="lazy" decoding="async" />
            <div className="project-details">
              {project.tag && <span className="project-tag">{project.tag}</span>}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.result && (
                <p className="project-result">Result: {project.result}</p>
              )}
              {project.points && (
                <ul className="project-points">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              <div className="tech-used">
                {project.techUsed.split(/\s*·\s*|,\s*/).map((tech, i) => (
                  <span key={i} className="tech-badge">
                    <TechIcon tech={tech} /> {tech}
                  </span>
                ))}
              </div>
              {project.repo && (
                <div className="project-links">
                  <a
                    className="project-link"
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick('github_click', { project: project.title })}
                    aria-label={`Open ${project.title} code on GitHub in a new tab`}
                  >
                    <FaGithub aria-hidden="true" /> View code on GitHub
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
      <CaseStudies />
    </div>
  );
};

export default Projects;
