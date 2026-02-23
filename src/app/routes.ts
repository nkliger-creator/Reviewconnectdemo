import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import TitleDetail from './pages/TitleDetail';
import ReviewFeed from './pages/ReviewFeed';
import Profile from './pages/Profile';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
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
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/signup',
    Component: SignUp,
  },
  {
    path: '*',
    Component: NotFound,
  },
]);