import { useMemo } from 'react';
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  ScrollRestoration,
} from 'react-router-dom';
import { routes } from './routesConfig';
import { SEO } from './components/SEO';

const RootLayout = () => (
  <>
    <SEO />
    <Outlet />
    <ScrollRestoration />
  </>
);

export const App = () => {
  const router = useMemo(
    () =>
      createBrowserRouter([
        { path: '/', element: <RootLayout />, children: routes },
      ]),
    []
  );
  return <RouterProvider router={router} />;
};
