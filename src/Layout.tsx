import React from 'react';
import Navbar from './components/NavBar';
import TerminalMode from './components/TerminalMode';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div>
      <Navbar />
      <main className="content">{children}</main>
      <TerminalMode />
    </div>
  );
};

export default Layout;
