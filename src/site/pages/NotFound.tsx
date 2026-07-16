import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <div className='min-h-screen flex items-center justify-center'>
      <div className='text-center'>
        <h1 className='palette-title mb-4'>404</h1>
        <p className='palette-large-text text-default mb-4'>
          Oops! The page you are looking for does not exist.
        </p>
        <Link to='/' className='underline'>
          Return to Home
        </Link>
      </div>
    </div>
  );
};
