import { Meta } from "./Meta";
import { AppConfig } from "@/utils/AppConfig";
import { Footer } from "@/components/footer/Footer";
import Banner from "@/components/shared/Banner";
import Header from "@/components/header/Header";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import Cookies from "js-cookie";
import { v4 as uuidv4 } from "uuid";

export default function Layout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const isHomePage = router.pathname === "/";

    // 跟踪用户访问数据
    const { data: session, status } = useSession();

    console.log("Session data:", session);
    useEffect(() => {
        const trackPageView = async (path: string) => {
            try {
                // 获取User-Agent
                const userAgent = navigator.userAgent || "unknown";

                // 获取匿名会话ID
                const anonymousSessionId = Cookies.get("anonymousSessionId");
                if (!anonymousSessionId) {
                    // 如果没有匿名会话ID，则生成一个新的
                    const newSessionId = uuidv4();
                    Cookies.set("anonymousSessionId", newSessionId, {
                        expires: 30 / (24 * 60), // 30 minutes
                        secure: process.env.NODE_ENV === "production",
                        sameSite: "strict",
                    });
                }

                // 获取匿名用户ID
                const anonymousUserId = Cookies.get("anonymousUserId");
                if (!anonymousUserId) {
                    // 如果没有匿名用户ID，则生成一个新的
                    const newUserId = "anonymous-" + uuidv4();
                    Cookies.set("anonymousUserId", newUserId, {
                        expires: 30 / (24 * 60), // 30 minutes
                        secure: process.env.NODE_ENV === "production",
                        sameSite: "strict",
                    });
                }

                const sessionId =
                    status === "authenticated" && session?.sessionId
                        ? session.sessionId
                        : anonymousSessionId;

                const userId =
                    status === "authenticated" && session?.user?.email
                        ? session.user.email
                        : anonymousUserId;

                await fetch(
                    `${process.env.NEXT_PUBLIC_SUB_PATH}/api/track/pageview`,
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            path,
                            userId,
                            userAgent,
                            sessionId: sessionId,
                        }),
                    }
                );
            } catch (error) {
                console.error("Failed to track page view:", error);
            }
        };

        trackPageView(router.asPath);
        router.events.on("routeChangeComplete", trackPageView);

        return () => {
            router.events.off("routeChangeComplete", trackPageView);
        };
    }, [router.asPath, router.events, status, session]);

    return (
        <main className="text-gray-700 h-screen">
            <Meta title={AppConfig.title} description={AppConfig.description} />
            <Header />
            {/* 仅在非首页显示Banner */}
            {!isHomePage && <Banner />}
            {children}
            <Footer />
        </main>
    );
}
