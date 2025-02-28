import { signIn, useSession } from "next-auth/react";
import { ComponentType, useEffect } from "react";
import { useRouter } from "next/router";
import { Role } from "@/pages/api/auth/[...nextauth]";


export default function WithAuth<T extends object>(
  WrappedComponent: ComponentType<T>,
  allowedRoles: Role[] = [],
) {
  return function WithAuthComponent(props: T) {
    const { data: session, status } = useSession();
    const router = useRouter();
    console.log('WithAuth HOC:', { session, status, time: new Date().toISOString() });

    // check if user has the access to the page
    const hasRequiredRole = () => {
      if (!session?.user) {
        return false;
      }

      if (allowedRoles.length === 0) {
        return true;
      }

      const userRole = session?.user?.roles as Role[];
      return allowedRoles.some((role) => userRole.includes(role));
    }

    useEffect(() => {
      if (status === "unauthenticated" && allowedRoles.length > 0) {
        signIn();
      }
    }, [session, status]);

    if (status === "loading") {
      return (
        <div className="flex-1 text-white text-center">
          <h1>Loading...</h1>
          <h4>Please wait while we check your authentication status.</h4>
        </div>
      );
    }

    if (status === "unauthenticated" && allowedRoles.length > 0) {
      return (
        <div className="flex-1 text-white text-center">
          <h1>Authentication Required</h1>
          <h4>
            You need to be logged in to view this page.
            Redirecting to login...
          </h4>
        </div>
      );
    }

    if (status === "authenticated" && !hasRequiredRole()) {
      return (
        <div className="flex-1 text-white text-center">
          <h1>Access Denied.</h1>
          <h4>
            You do not have the necessary permissions to access this page.
            Please login with the authorized account.
          </h4>
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  };
}
