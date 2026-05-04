import { FaArrowLeft } from 'react-icons/fa6';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';

function NotFound() {
  return (
    <Container className="py-28 sm:py-36">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300/75">404</p>
        <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
          The page you requested does not exist. Use the navigation to return to the main portfolio experience.
        </p>
        <div className="mt-8 flex justify-center">
          <Button to="/" variant="primary">
            <FaArrowLeft className="h-4 w-4" />
            Back Home
          </Button>
        </div>
      </div>
    </Container>
  );
}

export default NotFound;