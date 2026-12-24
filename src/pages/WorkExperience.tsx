import React from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { MdOutlineWork as WorkIcon } from 'react-icons/md';
import { IoSchool as SchoolIcon } from 'react-icons/io5';
import { FaStar as StarIcon } from 'react-icons/fa';
import './WorkExperience.css';

interface TimelineItem {
  timelineType: 'work' | 'education';
  title: string;
  name: string;
  location: string;
  dateRange: string;
  techStack?: string;
  bullets: string[];
}

// Content from the portfolio brief. Newest first, work and education mixed by start date.
const timeLineData: TimelineItem[] = [
  {
    timelineType: 'work',
    title: 'Gen AI Associate Developer',
    name: 'Davies Ember Inc.',
    location: 'Halifax, Nova Scotia',
    dateRange: 'May 2025 – Present',
    bullets: [
      'Work on an AI document processing platform for Life and Health insurance payment review: it reads invoices and verification forms, extracts and validates the data, applies business and carrier rules, and routes each case to automated payment, human review or exception handling.',
      'Built the reviewer experience: a React and TypeScript portal and Python APIs with claim search, review breakdowns, case assignment, operational analytics and role-based access behind enterprise SSO.',
      'Work on the production Azure architecture: event-driven ingestion, durable workflow orchestration, retries, failure handling and parallel processing.',
      'Delivered the Home Health Agency invoice payment type from requirements to production, and made the pipeline configuration-driven so new payment types onboard without new code.',
      'Built review tooling where examiners correct outcomes and manage coverage and categorisation rules, with version history and rollback.',
      'Partner with business users and senior stakeholders in weekly feedback sessions, and turn their input into workflow changes. Contribute to infrastructure as code, CI/CD across dev, test and prod, monitoring, alerts and per-document cost tracking.'
    ]
  },
  {
    timelineType: 'work',
    title: 'Data Integration Specialist',
    name: 'Graphite Innovation & Technology',
    location: 'Dartmouth, Nova Scotia',
    dateRange: 'Jan 2024 – Mar 2025',
    bullets: [
      'Scoped, built and deployed a company-wide analytics dashboard with React.js, Express.js and AWS, so teams see vessel data in real time.',
      'Wrote Python scripts to clean, process and analyse raw vessel data, which improved data accuracy and operational efficiency.',
      'Owned the SQL data layer: complex queries, performance tuning and data integrity.',
      'Automated data workflows to cut manual effort.'
    ]
  },
  {
    timelineType: 'education',
    name: 'Dalhousie University',
    title: 'Master of Applied Computer Science',
    location: 'Halifax, Nova Scotia',
    dateRange: 'Jan 2023 – Apr 2024',
    bullets: [
      'GPA 3.78/4.30',
      'Coursework: Advanced Cloud Computing, Serverless Computing, Data Management and Warehousing, Human Computer Interaction and UX.'
    ]
  },
  {
    timelineType: 'work',
    title: 'Associate Software Engineer',
    name: 'Accenture Solutions Pvt. Ltd.',
    location: 'Bangalore, India',
    dateRange: 'Nov 2021 – Sep 2022',
    bullets: [
      'Developed and tested Java features in an agile team and delivered to project timelines.',
      'Passed all required technical assessments.',
      'Worked with cross-functional teams to deliver solutions on schedule.'
    ]
  },
  {
    timelineType: 'work',
    title: 'Intern',
    name: 'Suven Consultants & Technology Pvt. Ltd.',
    location: 'Ahmedabad, India',
    dateRange: 'Sep 2020 – Nov 2020',
    bullets: [
      'Designed and built chatbots with Dialogflow.',
      'Developed and deployed a chatbot project.',
      'Integrated the chatbot with Facebook Messenger.'
    ]
  },
  {
    timelineType: 'education',
    name: 'Indus University',
    title: 'Bachelor of Computer Engineering',
    location: 'Ahmedabad, India',
    dateRange: 'Aug 2017 – June 2021',
    bullets: [
      'CGPA 9.54/10.00',
      'Coursework: Data Structures, Object Oriented Programming, Software Engineering, Database Management, Web Development and Data Analysis.'
    ]
  }
];

const WorkExperience: React.FC = () => {
  if (!timeLineData || timeLineData.length === 0) return <div>No timeline data available.</div>;

  return (
    <>
      <div className="timeline-container page-enter">
        <h1 className="timeline-title">📅 Work Experience & Education Timeline</h1>
      </div>
      <VerticalTimeline>
        {timeLineData.map((item, index) => (
          <VerticalTimelineElement
            key={index}
            className={`vertical-timeline-element--${item.timelineType}`}
            contentStyle={
              item.timelineType === "work"
                ? index === 0
                  ? { background: 'rgb(33, 150, 243)', color: '#fff' }
                  : { background: 'rgb(240, 240, 240)', color: '#fff' }
                : { background: 'rgb(255, 224, 230)', color: '#fff' }
            }
            contentArrowStyle={
              item.timelineType === "work"
                ? { borderRight: index === 0 ? '7px solid rgb(33, 150, 243)' : '7px solid rgb(240, 240, 240)' }
                : { borderRight: '7px solid rgb(255, 224, 230)' }
            }
            date={item.dateRange}
            dateClassName={
              item.timelineType === "work"
                ? index === 0
                  ? "date-dark-bg"
                  : "date-light-bg"
                : "date-light-bg"
            }
            iconStyle={
              item.timelineType === "work"
                ? { background: 'rgb(33, 150, 243)', color: '#fff' }
                : { background: 'rgb(255, 160, 200)', color: '#fff' }
            }
            icon={item.timelineType === "work" ? <WorkIcon /> : <SchoolIcon />}
          >
            <div style={{ color: 'black' }}>
              <h3 className="vertical-timeline-element-title">{item.title}</h3>
              <h4 className="vertical-timeline-element-subtitle">{item.name}</h4>
              <p className="vertical-timeline-element-dates">{item.dateRange}</p>
              <p className="vertical-timeline-element-location">{item.location}</p>
              {item.techStack && <p className="vertical-timeline-element-tech">🔧 {item.techStack}</p>}
              <ul className="vertical-timeline-element-bullets">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </VerticalTimelineElement>
        ))}
        <VerticalTimelineElement
          iconStyle={{ background: 'rgb(16, 204, 82)', color: '#fff' }}
          icon={<StarIcon />}
        />
      </VerticalTimeline>
    </>
  );
};

export default WorkExperience;
