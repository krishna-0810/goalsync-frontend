import React from 'react';
import Header from "./Header";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="flex bg-slate-50 min-h-screen">

      <Sidebar />

      <div className="flex-1 flex flex-col min-h-screen w-full relative">
        <Header />

        <main className="p-8 max-w-[1200px] w-full mx-auto relative z-10 slide-up">
          {children}
        </main>
      </div>

    </div>
  );
};

export default Layout;
