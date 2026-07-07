import React from 'react';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';

function Layout({ children, maxWidth = 'max-w-[630px]' }) {
  return (
    <div className="min-h-screen bg-ig-bg text-ig-text">
      <Sidebar />
      <main className={`md:ml-[72px] xl:ml-[245px] pb-16 md:pb-0 mx-auto ${maxWidth}`}>
        {children}
      </main>
      <BottomNav />
    </div>
  );
}

export default Layout;
