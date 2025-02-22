import { useEffect } from "react";

import { signOut } from "next-auth/react";
import router from "next/router";

const AccessDenied = () => {
  useEffect(() => {
    const handleSignOut = async () => {
      await signOut({ redirect: false });
      router.push("/auth/login");
    };

    handleSignOut();
  }, []);

  return (
    <>
      <div className="flex-1 text-white">
        <h1>Access Denied.</h1>
        <h4>
          You do not have the necessary permissions to access this page. Please
          login with the authorized account.
        </h4>
      </div>
    </>
  );
};

export default AccessDenied;
