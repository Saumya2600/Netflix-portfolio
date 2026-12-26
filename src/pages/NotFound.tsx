import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound: React.FC = () => {
  return (
    <main className="not-found">
      <span className="not-found-code">Error 404</span>
      <h1>Lost your way?</h1>
      <p>
        This episode is not available. The link may be old, or the page may have moved.
      </p>
      <Link to="/profile/saumya" className="not-found-home">
        Back to home
      </Link>
    </main>
  );
};

export default NotFound;
