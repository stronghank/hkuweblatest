import { FaLock } from 'react-icons/fa';
import { useRouter } from 'next/router';
import { signIn } from 'next-auth/react';
import Button from './Button';

const AccessDenied: React.FC = () => {
  const router = useRouter();

  return (
    <div className="flex-1 text-center min-h-[80vh] flex flex-col justify-center items-center p-4 bg-white dark:bg-gray-900">
      <div className="max-w-md w-full p-6 bg-white dark:bg-gray-800 rounded-lg">
        <div className="text-red-500 mb-4 flex justify-center">
          <FaLock size={60} />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Access Denied</h1>
        
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          You do not have the necessary permissions to access this page.
          Please login with an authorized account or contact the administrator.
        </p>
        

        <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
          <Button
            variant="primary"
            onClick={() => signIn()}
          >
            Login In
          </Button>
          <Button
            variant="secondary"
            onClick={() => router.push('/')}
          >
            Go Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AccessDenied;