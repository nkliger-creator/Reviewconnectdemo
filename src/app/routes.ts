import { createBrowserRouter, Navigate } from 'react-router';
import Home from './pages/Home';
import TitleDetail from './pages/TitleDetail';
import ReviewFeed from './pages/ReviewFeed';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/title/:id',
    Component: TitleDetail,
  },
  {
    path: '/reviews',
    Component: ReviewFeed,
  },
  {
    path: '/profile',
    Component: Profile,
  },
  // Old login/signup links now just go to home (no sign-in anymore)
  { path: '/login', element: <Navigate to="/" replace /> },
  { path: '/signup', element: <Navigate to="/" replace /> },
  {
    path: '*',
    Component: NotFound,
  },
]);