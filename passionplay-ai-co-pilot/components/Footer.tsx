
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-surface/30 mt-12 py-4 border-t border-brand-border">
      <div className="container mx-auto px-4 text-center">
        <p className="text-xs text-brand-text-secondary">
          &copy; {new Date().getFullYear()} PassionPlay. All Rights Reserved. For entertainment & guidance purposes only.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
