import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const AboutPage = lazy(() => import('@/pages/About/AboutPage'));
const ProgramsPage = lazy(() => import('@/pages/Programs/ProgramsPage'));
const CourseDetailPage = lazy(() => import('@/pages/CourseDetails/CourseDetailPage'));
const TeamPage = lazy(() => import('@/pages/Team/TeamPage'));
const TrainerDetailPage = lazy(() => import('@/pages/Team/TrainerDetailPage'));
const GalleryPage = lazy(() => import('@/pages/Gallery/GalleryPage'));
const NewsPage = lazy(() => import('@/pages/News/NewsPage'));
const NewsArticlePage = lazy(() => import('@/pages/News/NewsArticlePage'));
const RegistrationPage = lazy(() => import('@/pages/Registration/RegistrationPage'));
const ContactPage = lazy(() => import('@/pages/Contact/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    ErrorBoundary: ErrorBoundary,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/programs', element: <ProgramsPage /> },
      { path: '/programs/:slug', element: <CourseDetailPage /> },
      { path: '/team', element: <TeamPage /> },
      { path: '/team/:slug', element: <TrainerDetailPage /> },
      { path: '/gallery', element: <GalleryPage /> },
      { path: '/news', element: <NewsPage /> },
      { path: '/news/:slug', element: <NewsArticlePage /> },
      { path: '/register', element: <RegistrationPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/home', element: <Navigate to="/" replace /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
