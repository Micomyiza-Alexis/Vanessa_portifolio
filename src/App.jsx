import { AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import Loader from './components/Loader';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setIsLoading(false), 1800);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">{isLoading ? <Loader key="loader" /> : null}</AnimatePresence>
      <HomePage />
      {!isLoading ? <ScrollToTop /> : null}
    </>
  );
}
