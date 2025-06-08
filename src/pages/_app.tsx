import "@/styles/global.css";
import type { AppProps } from "next/app";
import Layout from "@/components/layout/Layout";
import { SessionProvider, useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";

const MyApp = ({ Component, pageProps }: AppProps) => {
    const router = useRouter();
    const isAuthPage = router.pathname.startsWith("/auth/login");
    if (isAuthPage) {
        return <Component {...pageProps} />;
    }

    return (
        <SessionProvider
            session={pageProps.session}
            basePath="/hkuwebcatalog/api/auth"
        >
            <Layout>
                <Component {...pageProps} />
            </Layout>
        </SessionProvider>
    );
};

export default MyApp;
