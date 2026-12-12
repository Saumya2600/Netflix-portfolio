import React from 'react';
import { motion } from 'motion/react';
import './Skills.css';
import { CgCPlusPlus } from "react-icons/cg";
import { IoLogoHtml5 } from "react-icons/io";
import { MdCss } from "react-icons/md";
import { IoLogoJavascript } from "react-icons/io5";
import { DiRedis } from "react-icons/di";
import { TbBrandReactNative } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { AiOutlineConsoleSql } from "react-icons/ai";
import { FaReact, FaPython, FaNode,FaGit,FaGitAlt,FaAngular,FaNodeJs, FaAws,FaJenkins, FaDocker, FaJava,FaMicrosoft,FaJira, FaCloud, FaSyncAlt, FaExchangeAlt, FaDatabase, FaBolt, FaNetworkWired, FaFileAlt, FaRobot, FaHdd, FaKey, FaCode, FaProjectDiagram, FaUserShield, FaEye, FaBrain, FaFolderOpen } from 'react-icons/fa';
import { SiRubyonrails,SiVercel ,SiPostman ,SiMongodb ,SiTypescript ,SiAmazondynamodb , SiPostgresql, SiMysql, SiKubernetes, SiGooglecloud, SiSpringboot, SiPhp, SiNetlify, SiHeroku, SiRabbitmq, SiImessage,SiTableau } from 'react-icons/si';
import { SPRINGS } from '../motion/tokens';


const iconMap: { [key: string]: JSX.Element } = {
  SiRubyonrails: <SiRubyonrails />,
  FaNode: <FaNode />,
  IoLogoJavascript: <IoLogoJavascript />,
  SiVercel: <SiVercel  />,
  TbBrandReactNative: <TbBrandReactNative />,
  CgCPlusPlus: <CgCPlusPlus />,
  SiSpringboot: <SiSpringboot />,
  FaJira: <FaJira />,
  FaMicrosoft: <FaMicrosoft />,
  FaCloud: <FaCloud />,
  FaSyncAlt: <FaSyncAlt />,
  FaExchangeAlt: <FaExchangeAlt />,
  FaDatabase: <FaDatabase />,
  FaBolt: <FaBolt />,
  FaNetworkWired: <FaNetworkWired />,
  FaFileAlt: <FaFileAlt />,
  FaRobot: <FaRobot />,
  FaHdd: <FaHdd />,
  FaKey: <FaKey />,
  FaCode: <FaCode />,
  FaProjectDiagram: <FaProjectDiagram />,
  FaUserShield: <FaUserShield />,
  FaEye: <FaEye />,
  FaBrain: <FaBrain />,
  FaFolderOpen: <FaFolderOpen />,
  FaJenkins: <FaJenkins />, 
  VscVscode: <VscVscode />,
  AiOutlineConsoleSql: <AiOutlineConsoleSql />,
  FaJava: <FaJava />,
  FaNodeJs: <FaNodeJs  />,
  FaAngular: <FaAngular  />,
  DiRedis: <DiRedis />,
  SiPhp: <SiPhp />,
  SiAmazondynamodb: <SiAmazondynamodb  />,
  IoLogoHtml5: <IoLogoHtml5 />,
  MdCss: <MdCss />,
  FaReact: <FaReact />,
  SiPostman: <SiPostman />,
  FaGit: <FaGit  />,
  FaGitAlt: <FaGitAlt />,
  SiMongodb: <SiMongodb  />,
  SiTypescript: <SiTypescript  />,
  FaAws: <FaAws />,
  FaPython: <FaPython />,
  SiTableau: <SiTableau />,
  FaDocker: <FaDocker />,
  SiPostgresql: <SiPostgresql />,
  SiMysql: <SiMysql />,
  SiKubernetes: <SiKubernetes />,
  SiGooglecloud: <SiGooglecloud />,
  SiHeroku: <SiHeroku />,
  SiNetlify: <SiNetlify />,
  SiRabbitmq: <SiRabbitmq />,
  SiImessage: <SiImessage />,
};

// Hardcode your skills
const skillsData = [
  // Programming Languages
  {
    category: "Programming Languages",
    name: "JavaScript",
    description: "Experienced in building dynamic web applications and APIs.",
    icon: "IoLogoJavascript" // Using Node.js icon as a proxy for JavaScript
  },
  {
    category: "Programming Languages",
    name: "TypeScript",
    description: "Proficient in adding type safety to JavaScript projects.",
    icon: "SiTypescript"
  },
  {
    category: "Programming Languages",
    name: "Java",
    description: "Skilled in developing backend applications with Spring Boot.",
    icon: "FaJava"
  },
  {
    category: "Programming Languages",
    name: "Python",
    description: "Used for data analysis, automation, and serverless applications.",
    icon: "FaPython" 
  },
  {
    category: "Programming Languages",
    name: "C++",
    description: "Proficient with object-oriented programming and system-level development.",
    icon: "CgCPlusPlus" // Using Java icon as a placeholder; you can add a C++ icon
  },
  // Azure
  {
    category: "Azure",
    name: "Azure Functions",
    description: "Serverless compute that runs the Python APIs on Azure.",
    icon: "FaCloud"
  },
  {
    category: "Azure",
    name: "Durable Functions",
    description: "Runs long invoice workflows as orchestrations on Azure.",
    icon: "FaSyncAlt"
  },
  {
    category: "Azure",
    name: "Cosmos DB",
    description: "NoSQL database for the payment automation platform.",
    icon: "FaDatabase"
  },
  {
    category: "Azure",
    name: "Service Bus",
    description: "Message broker for reliable messaging between services.",
    icon: "FaExchangeAlt"
  },
  {
    category: "Azure",
    name: "Event Grid",
    description: "Event routing so services react when something happens.",
    icon: "FaBolt"
  },
  {
    category: "Azure",
    name: "API Management",
    description: "Gateway to publish, secure and monitor the APIs.",
    icon: "FaNetworkWired"
  },
  {
    category: "Azure",
    name: "Document Intelligence",
    description: "Reads text and tables from invoices and verification forms.",
    icon: "FaFileAlt"
  },
  {
    category: "Azure",
    name: "Azure OpenAI",
    description: "Runs OpenAI models such as GPT-4.1 inside Azure.",
    icon: "FaRobot"
  },
  {
    category: "Azure",
    name: "Blob Storage",
    description: "Object storage for documents and files on Azure.",
    icon: "FaHdd"
  },
  {
    category: "Azure",
    name: "Entra ID",
    description: "Identity service for sign-in and role-based access.",
    icon: "FaKey"
  },
  // AWS
  {
    category: "AWS",
    name: "Lambda",
    description: "Serverless compute that runs the Python services.",
    icon: "FaCode"
  },
  {
    category: "AWS",
    name: "API Gateway",
    description: "Front door for the serverless APIs.",
    icon: "FaNetworkWired"
  },
  {
    category: "AWS",
    name: "DynamoDB",
    description: "NoSQL database for the serverless applications.",
    icon: "FaDatabase"
  },
  {
    category: "AWS",
    name: "S3",
    description: "Object storage for files, images and data.",
    icon: "FaFolderOpen"
  },
  {
    category: "AWS",
    name: "Bedrock",
    description: "Managed access to foundation models for the AI features.",
    icon: "FaBrain"
  },
  {
    category: "AWS",
    name: "Step Functions",
    description: "Orchestrates multi-step serverless workflows.",
    icon: "FaProjectDiagram"
  },
  {
    category: "AWS",
    name: "Cognito",
    description: "Handles sign-in and user access for the serverless apps.",
    icon: "FaUserShield"
  },
  {
    category: "AWS",
    name: "Rekognition",
    description: "Image analysis for the mask detection pipeline.",
    icon: "FaEye"
  },
  // Web & App Development
  {
    category: "Web & App Development",
    name: "React.js",
    description: "Built interactive UIs and dashboards for real-time data visualization.",
    icon: "FaReact"
  },
  {
    category: "Web & App Development",
    name: "React Native",
    description: "Developed cross-platform mobile applications.",
    icon: "TbBrandReactNative"
  },
  {
    category: "Web & App Development",
    name: "Node.js",
    description: "Created RESTful APIs and backend services with Express.js.",
    icon: "FaNode"
  },
  {
    category: "Web & App Development",
    name: "Express.js",
    description: "Designed scalable backend APIs for web applications.",
    icon: "FaNodeJs"
  },
  {
    category: "Web & App Development",
    name: "Spring Boot",
    description: "Developed robust backend applications with Java.",
    icon: "SiSpringboot"
  },
  {
    category: "Web & App Development",
    name: "Angular",
    description: "Familiar with building single-page applications.",
    icon: "FaAngular" // Note: FaAngular isn't in iconMap, but you can add it
  },
  {
    category: "Web & App Development",
    name: "HTML",
    description: "Experienced in structuring web content.",
    icon: "IoLogoHtml5"
  },
  {
    category: "Web & App Development",
    name: "CSS",
    description: "Skilled in styling and responsive design.",
    icon: "MdCss"
  },
  // Cloud & DevOps
  {
    category: "Cloud & DevOps",
    name: "Google Cloud",
    description: "Familiar with cloud functions and infrastructure.",
    icon: "SiGooglecloud"
  },
  {
    category: "Cloud & DevOps",
    name: "CI/CD",
    description: "Implemented continuous integration and deployment pipelines.",
    icon: "FaGitAlt"
  },
  {
    category: "Cloud & DevOps",
    name: "Docker",
    description: "Containerized applications for consistent deployment.",
    icon: "FaDocker"
  },
  {
    category: "Cloud & DevOps",
    name: "Kubernetes",
    description: "Managed container orchestration for scalable applications.",
    icon: "SiKubernetes"
  },
  // Databases
  {
    category: "Databases",
    name: "MySQL",
    description: "Optimized queries for performance in web applications.",
    icon: "SiMysql"
  },
  {
    category: "Databases",
    name: "SQL Server",
    description: "Managed relational databases for enterprise applications.",
    icon: "AiOutlineConsoleSql" // Using MySQL icon as a proxy
  },
  {
    category: "Databases",
    name: "MongoDB",
    description: "Worked with NoSQL databases for flexible data storage.",
    icon: "SiMongodb" // Note: SiMongodb isn't in iconMap, but you can add it
  },
  {
    category: "Databases",
    name: "DynamoDB",
    description: "Used in serverless applications for high scalability.",
    icon: "SiAmazondynamodb" // Using PostgreSQL icon as a proxy
  },
  {
    category: "Databases",
    name: "PostgreSQL",
    description: "Managed relational databases with optimized queries.",
    icon: "SiPostgresql"
  },
  {
    category: "Databases",
    name: "Redis",
    description: "Utilized for caching and improving application performance.",
    icon: "DiRedis" // Note: SiRedis isn't in iconMap, but you can add it
  },
  // Tools and Technologies
  {
    category: "Tools and Technologies",
    name: "Power BI",
    description: "Developed interactive dashboards for sales analysis.",
    icon: "FaMicrosoft" // Using Microsoft icon as a proxy
  },
  {
    category: "Tools and Technologies",
    name: "Tableau",
    description: "Familiar with data visualization and business intelligence.",
    icon: "SiTableau" // Using Microsoft icon as a proxy
  },
  {
    category: "Tools and Technologies",
    name: "Git",
    description: "Managed version control for collaborative projects.",
    icon: "FaGit"
  },
  {
    category: "Tools and Technologies",
    name: "Postman",
    description: "Tested and debugged APIs during development.",
    icon: "SiPostman" // Using Git icon as a placeholder
  },
  {
    category: "Tools and Technologies",
    name: "Vercel",
    description: "Hosted various projects on it and have in depth knowledge.",
    icon: "SiVercel" // Using Microsoft icon as a proxy
  },
  {
    category: "Tools and Technologies",
    name: "Jenkins",
    description: "Automated CI/CD pipelines for efficient deployment.",
    icon: "FaJenkins" // Note: FaJenkins isn't in iconMap, but you can add it
  },
  {
    category: "Tools and Technologies",
    name: "VS Code",
    description: "Primary IDE for development and debugging.",
    icon: "VscVscode" // Using Git icon as a placeholder
  },
  {
    category: "Tools and Technologies",
    name: "Jira",
    description: "Managed project tasks and workflows in agile teams.",
    icon: "FaJira" // Using Git icon as a placeholder
  }
];

const Skills: React.FC = () => {
  if (skillsData.length === 0) return <div>No skills available.</div>;

  const skillsByCategory = skillsData.reduce((acc: any, skill: any) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <div className="skills-container page-enter">
      <h1 className="skills-title">Skills</h1>
      {Object.keys(skillsByCategory).map((category, index) => (
        <div key={index} className="skill-category">
          <h3 className="category-title">{category}</h3>
          <div className="skills-grid">
            {skillsByCategory[category].map((skill: any, idx: number) => (
              <motion.div
                key={idx}
                className="skill-card"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRINGS.base}
              >
                <div className="icon">{iconMap[skill.icon] || <FaReact />}</div>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-description">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Skills;