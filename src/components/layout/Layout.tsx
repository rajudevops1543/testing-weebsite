import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
    <header className="w-full px-6 py-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <span className="text-xl font-semibold text-purple-700 dark:text-purple-400">AI & Agentic Startup</span>
    </header>
    <main className="flex-1">{children}</main>
    <footer className="w-full px-6 py-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 text-center text-sm">
      &copy; {new Date().getFullYear()} AI & Agentic Startup. Powered by 21st.dev UI.
    </footer>
  </div>
);

export default Layout;