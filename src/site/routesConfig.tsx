import { Index } from './pages/Index';
import { NotFound } from './pages/NotFound';
import { Contact } from './pages/Contact';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { Portfolio } from './pages/Portfolio';
import { Team } from './pages/Team';

export const routes = [
  { index: true, element: <Index /> },
  { path: '/contact', element: <Contact /> },
  { path: '/privacy-policy', element: <PrivacyPolicy /> },
  { path: '/portfolio', element: <Portfolio /> },
  { path: '/team', element: <Team /> },
  {
    path: '*',
    element: <NotFound />,
  },
];
