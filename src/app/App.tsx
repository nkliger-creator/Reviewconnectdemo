import { RouterProvider } from 'react-router';
import { router } from './routes';
import { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  useEffect(() => {
    // Add dark class to html element for Tailwind dark mode
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}