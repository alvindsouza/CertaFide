import React, { useState } from 'react';
import Header from './Header/Header';
import BottomNav from './BottomNav/BottomNav';
import SideMenu from './SideMenu/SideMenu';

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div style={{ paddingBottom: '80px', minHeight: '100vh', position: 'relative' }}>
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <main style={{ padding: '1rem' }}>
        {children}
      </main>
      <BottomNav />
    </div>
  );
};

export default Layout;