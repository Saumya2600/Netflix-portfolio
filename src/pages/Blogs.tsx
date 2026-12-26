import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import './Blogs.css';
import { SPRINGS } from '../motion/tokens';

const blogsData = [
  {
    title: "Recreating Shopify’s BFCM Globe Using react-globe.gl",
    platform: "The New Stack",
    link: "https://thenewstack.io/recreating-shopifys-bfcm-globe-using-react-globe-gl/",
    description: "A tutorial on recreating Shopify's 3D Thanksgiving globe using the react-globe.gl library for globe data visualization.",
  },
  {
    title: "Build A Stunning Generative AI App with a React IDE",
    platform: "Catalins.tech",
    link: "https://catalins.tech/build-a-stunning-generative-ai-app-with-a-react-ide",
    description: "A guide on building a generative AI application that creates images from user prompts using React and a visual IDE.",
  },
  {
    title: "Turbocharging React with WebAssembly",
    platform: "OpenReplay Blog",
    link: "https://blog.openreplay.com/turbocharging-react-with-webassembly",
    description: "An article exploring how to integrate WebAssembly with React to enhance performance in front-end applications.",
  },
  {
    title: "React + AI Stack for 2025",
    platform: "Builder.io",
    link: "https://www.builder.io/blog/react-ai-stack-2025",
    description: "An overview of React and AI tools for developers in 2025, including AI-assisted development options like Visual Copilot for generating React code from Figma designs.",
  },
  {
    title: "Building Web Apps with React, WebAssembly, and Go",
    platform: "Medium",
    link: "https://medium.com/@akshayspatel/building-web-apps-with-react-webassembly-and-go-lang-6c3377b5a20e",
    description: "A tutorial on integrating WebAssembly with React using Go, highlighting the performance benefits of Wasm in web applications.",
  },
];

const Blogs: React.FC = () => {
  return (
    <div className="blogs-container page-enter">
      <section className="my-writing" aria-labelledby="my-writing-heading">
        <h2 className="my-writing-title" id="my-writing-heading">
          My writing
        </h2>
        <p className="my-writing-intro">Posts I wrote from my own work.</p>
        <Link to="/blogs/ai-safety-in-production" className="my-post-card">
          <span className="my-post-tag">Production AI</span>
          <h3 className="my-post-title">How I keep AI safe in production</h3>
          <p className="my-post-summary">
            Five rules I use in real systems: people own the exceptions, rules stay out of code,
            every decision keeps a reason, AI numbers are checked before they act, and research tools
            are read-only by default.
          </p>
          <span className="my-post-link" aria-hidden="true">
            Read the post
          </span>
        </Link>
      </section>

      <h1 className="blogs-title">📝 Blogs That Inspire Me</h1>
      <p className="blogs-intro">A collection of insightful articles on React-globe, generative AI, and WebAssembly with React that I find inspiring.</p>
      <div className="blogs-list">
        {blogsData.length > 0 ? (
          blogsData.map((blog, index) => (
            <motion.div
              key={index}
              className="blog-card"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRINGS.base}
            >
              <h2 className="blog-title">{blog.title}</h2>
              <p className="blog-platform">{blog.platform}</p>
              <a href={blog.link} target="_blank" rel="noopener noreferrer" className="blog-link">
                Read More
              </a>
              <p className="blog-description">{blog.description}</p>
            </motion.div>
          ))
        ) : (
          <p>No blogs available.</p>
        )}
      </div>
    </div>
  );
};

export default Blogs;