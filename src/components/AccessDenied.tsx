import { FaLock } from 'react-icons/fa';
import { useRouter } from 'next/router';
import { signIn } from 'next-auth/react';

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
          <button 
            onClick={() => signIn()}
            className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 shadow-lg hover:shadow-xl"
          >
            Login
          </button>
          <button 
            onClick={() => router.push('/')}
            className="bg-white hover:bg-gray-100 text-teal-800 font-bold py-3 px-6 rounded-lg transition duration-300 shadow-lg hover:shadow-xl"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccessDenied;