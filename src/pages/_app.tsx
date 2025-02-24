import "../styles/global.css";
import "../styles/collectionTbl.css";
import type { AppProps } from "next/app";
import Layout from "@/components/layout/Layout";
import { SessionProvider } from "next-auth/react";
import { useRouter } from "next/router";

const MyApp = ({
  Component,
  pageProps: { session, ...pageProps },
}: AppProps) => {
  const router = useRouter();
  const isAuthPage = router.pathname.startsWith("/auth/login");
  if (isAuthPage) {
    return <Component {...pageProps} />;
  }

  return (
    <SessionProvider
      session={session}
      // basePath={`${process.env.NEXT_PUBLIC_SUB_PATH}/api/auth`}
      basePath="/hkuwebcatalog/api/auth"
    >
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </SessionProvider>
  );
};

export default MyApp;
