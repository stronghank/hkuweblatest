import "../styles/global.css";
import "../styles/collectionTbl.css";
import type { AppProps } from "next/app";
import Layout from "@/components/layout/Layout";
import { SessionProvider } from "next-auth/react";

const MyApp = ({
  Component,
  pageProps: { session, ...pageProps },
}: AppProps) => (
  // <SessionProvider session={session}>
  <Layout>
    <Component {...pageProps} />
  </Layout>
  // </SessionProvider>
);

export default MyApp;
