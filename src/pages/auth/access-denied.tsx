import { useEffect } from 'react';
import { Meta } from '../../layout/Meta';
import { Banner } from '../../templates/Banner';
import { Footer } from '../../templates/Footer';
import { Hero } from '../../templates/Hero';
import { AppConfig } from '../../utils/AppConfig';

import { signOut } from "next-auth/react";
import router from 'next/router';

const AccessDenied = () => {
  useEffect(() => {
    const handleSignOut = async () => {
      await signOut({ redirect: false });
      router.push('/login');
    };
    
    handleSignOut();
  }, []);

  return (
    <>
      <Banner image="/assets/images/banner1.png" />
      <div className="flex-1 text-white">
        <h1>Access Denied.</h1>
        <h4>
          You do not have the necessary permissions to access this page. Please login with the authorized account.
        </h4>
      </div>
    </>

  );
};

export default AccessDenied;
