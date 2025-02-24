import { useSession } from "next-auth/react";
import { ComponentType } from "react";

export default function WithAuth<T extends object>(
  WrappedComponent: ComponentType<T>
) {
  return function WithAuthComponent(props: T) {
    // const { status } = useSession();
    const session = {
      user: {
        isAdmin: false,
      },
    };
    const status = "authenticated";

    // @ts-ignore
    if (status === "loading") {
      return (
        <div className="flex-1 text-white text-center">
          <h1>Loading...</h1>
          <h4>Please wait while we check your authentication status.</h4>
        </div>
      );
    }

    // @ts-ignore
    if (status === "unauthenticated") {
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
