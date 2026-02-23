import { RouterProvider } from 'react-router';
import { router } from './routes';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    // Add dark class to html element for Tailwind dark mode
    document.documentElement.classList.add('dark');
  }, []);

  return <RouterProvider router={router} />;
}