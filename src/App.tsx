import React, { Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import NetflixTitle from './NetflixTitle';
import Layout from './Layout';

const ProfilePage = React.lazy(() => import('./profilePage/profilePage'));
const Browse = React.lazy(() => import('./browse/browse'));
const WorkExperience = React.lazy(() => import('./pages/WorkExperience'));
const Skills = React.lazy(() => import('./pages/Skills'));
const Projects = React.lazy(() => import('./pages/Projects'));
const ContactMe = React.lazy(() => import('./pages/ContactMe'));
const Music = React.lazy(() => import('./pages/Music'));
const Reading = React.lazy(() => import('./pages/Reading'));
const Blogs = React.lazy(() => import('./pages/Blogs'));
const BlogPost = React.lazy(() => import('./pages/BlogPost'));
const Certifications = React.lazy(() => import('./pages/Certifications'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

// Start each page at the top.
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

interface PageMeta {
  title: string;
  description: string;
}

const DEFAULT_META: PageMeta = {
  title: 'Saumya Shah | AI Engineer and Full Stack Developer',
  description:
    'AI engineer and full stack developer. AI payment automation live in production, a live open-source MCP server, a paper-trading bot, RAG tools and case studies.'
};

// One title and one description for each page. Facts only.
const PAGE_META: Record<string, PageMeta> = {
  '/projects': {
    title: 'Projects and case studies | Saumya Shah',
    description:
      'Case studies with architecture diagrams and a demo video: L&H Payment Automation, an open-source MCP server, a paper-trading bot, RAG security questionnaires and schema mapping.'
  },
  '/skills': {
    title: 'Skills | Saumya Shah',
    description:
      'Skills: Python, TypeScript, React 19, AWS, Azure, LLM tools, RAG and MCP servers.'
  },
  '/work-experience': {
    title: 'Work experience | Saumya Shah',
    description:
      'Work experience of Saumya Shah at Davies Ember Inc. and Kajima, with the projects, tools and results at each role.'
  },
  '/certifications': {
    title: 'Certifications | Saumya Shah',
    description: 'Certifications of Saumya Shah in cloud, AI and full stack development.'
  },
  '/contact-me': {
    title: 'Contact | Saumya Shah',
    description: 'Contact Saumya Shah by email or on LinkedIn.'
  },
  '/music': {
    title: 'Music | Saumya Shah',
    description: 'Music that Saumya Shah works to.'
  },
  '/reading': {
    title: 'Reading | Saumya Shah',
    description: 'Books and reading that Saumya Shah recommends.'
  },
  '/blogs': {
    title: 'Blogs | Saumya Shah',
    description: 'My post on keeping AI safe in production, plus articles on React, AI and WebAssembly that Saumya Shah finds useful.'
  },
  '/blogs/ai-safety-in-production': {
    title: 'How I keep AI safe in production | Saumya Shah',
    description:
      'Five rules I use in real AI systems: people own the exceptions, rules stay out of code, every decision keeps a reason, AI numbers are checked, and research tools are read-only.'
  },
  '/browse': {
    title: "Who's watching? | Saumya Shah",
    description: 'Pick a profile to see the portfolio of Saumya Shah in a different view.'
  },
  '/intro': {
    title: 'Saumya Shah | AI Engineer and Full Stack Developer',
    description: 'Portfolio of Saumya Shah, AI engineer and full stack developer.'
  }
};

const NOT_FOUND_META: PageMeta = {
  title: 'Page not found | Saumya Shah',
  description: 'This page is not available. Go back to the portfolio of Saumya Shah.'
};

const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

// Keep the browser tab title and share tags in step with the current page.
const RouteMeta: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta =
      PAGE_META[pathname] ??
      (pathname === '/' || pathname.startsWith('/profile/') ? DEFAULT_META : NOT_FOUND_META);
    const image = `${window.location.origin}/og-image.png`;
    document.title = meta.title;
    setMeta('meta[name="description"]', 'name', 'description', meta.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMeta('meta[property="og:image"]', 'property', 'og:image', image);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#e50914', fontSize: '24px', fontWeight: 'bold' }}>Loading...</div>}>
      <Analytics />
      <ScrollToTop />
      <RouteMeta />
      <Routes>
        <Route path="/" element={<Layout><ProfilePage /></Layout>} />
        <Route path="/intro" element={<NetflixTitle />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/profile/:profileName" element={<Layout><ProfilePage /></Layout>} />
        {/* <Route path="/work-permit" element={<Layout><WorkPermit /></Layout>} /> */}
        <Route path="/work-experience" element={<Layout><WorkExperience /></Layout>} />
        {/* <Route path="/recommendations" element={<Layout><Recommendations /></Layout>} /> */}
        <Route path="/skills" element={<Layout><Skills /></Layout>} />
        <Route path="/projects" element={<Layout><Projects /></Layout>} />
        <Route path="/contact-me" element={<Layout><ContactMe /></Layout>} />
        <Route path="/music" element={<Layout><Music /></Layout>} />
        <Route path="/reading" element={<Layout><Reading /></Layout>} />
        <Route path="/blogs" element={<Layout><Blogs /></Layout>} />
        <Route
          path="/blogs/ai-safety-in-production"
          element={<Layout><BlogPost /></Layout>}
        />
        <Route path="/certifications" element={<Layout><Certifications /></Layout>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default App;
