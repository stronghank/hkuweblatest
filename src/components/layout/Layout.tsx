import { Meta } from "./Meta";
import { AppConfig } from "@/utils/AppConfig";
import { Footer } from "@/components/footer/Footer";
import Banner from "@/components/shared/Banner";
import Header from "@/components/header/Header";
import { useRouter } from "next/router";

export default function Layout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const isHomePage = router.pathname === "/";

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
