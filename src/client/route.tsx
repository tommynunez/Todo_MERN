import { Navigate, RouteObject, useRoutes } from 'react-router-dom';
import { UnauthenticatedLayout } from '@/client/shared/components/layout/unauthenticated';
import { AuthenticatedLayout } from '@/client/shared/components/layout/authenticated';
import { LoginPage } from '@/client/features/authentication/pages/Login';
import { ForgotPasswordPage } from '@/client/features/authentication/pages/ForgotPassword';
import { ResetPasswordPage } from '@/client/features/authentication/pages/ResetPassword';
import { EmailConfirmationPage } from '@/client/features/authentication/pages/EmailConfirmation';
import { HomePage } from '@/client/features/home/pages/home';
import { SignUp } from '@/client/features/authentication/pages/Signup';
import { loggingMiddelware } from './shared/middleware/loggingMiddleware';
import { OverView } from './features/todo/pages/Overview';

const unauthenticatedRoutes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
    middleware: [loggingMiddelware],
  },
  {
    element: <UnauthenticatedLayout />,
    children: [
      {
        path: '/login',
        element: <LoginPage />,
      },
      {
        path: '/forgot-password',
        element: <ForgotPasswordPage />,
      },
      {
        path: '/reset-password',
        element: <ResetPasswordPage />,
      },
      {
        path: '/confirm-email',
        element: <EmailConfirmationPage />,
      },
      {
        path: '/signup',
        element: <SignUp />,
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
];

const authenticatedRoutes: RouteObject[] = [
  {
    element: <AuthenticatedLayout />,
    children: [
      {
        path: '/overview',
        element: <OverView />,
      },
      {
        path: '*',
        element: <Navigate to="/overview" replace />,
      },
    ],
  },
];

export const UnauthenticatedRoutes = () => useRoutes(unauthenticatedRoutes);

export const AuthenticatedRoutes = () => useRoutes(authenticatedRoutes);
