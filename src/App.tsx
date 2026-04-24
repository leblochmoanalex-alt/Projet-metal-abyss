/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Stories from './pages/Stories';
import Inspirations from './pages/Inspirations';
import Suggestions from './pages/Suggestions';
import Discoveries from './pages/Discoveries';
import Guardians from './pages/Guardians';
import Soul from './pages/Soul';
import Search from './pages/Search';
import Support from './pages/Support';
import Favorites from './pages/Favorites';
import { Page } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onPageChange={setCurrentPage} />;
      case 'stories':
        return <Stories onPageChange={setCurrentPage} />;
      case 'inspirations':
        return <Inspirations />;
      case 'suggestions':
        return <Suggestions onPageChange={setCurrentPage} />;
      case 'discoveries':
        return <Discoveries onPageChange={setCurrentPage} />;
      case 'guardians':
        return <Guardians onPageChange={setCurrentPage} />;
      case 'soul':
        return <Soul onPageChange={setCurrentPage} />;
      case 'search':
        return <Search />;
      case 'support':
        return <Support />;
      case 'favorites':
        return <Favorites onPageChange={setCurrentPage} />;
      default:
        return <Home onPageChange={setCurrentPage} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}
