import { Meta } from "./Meta";
import { AppConfig } from "@/utils/AppConfig";
import { Footer } from "@/components/footer/Footer";
import Banner from "@/components/Banner";
import Header from "@/components/header/Header";
import { useRouter } from "next/router";

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <main className="text-gray-700 h-screen">
      <Meta title={AppConfig.title} description={AppConfig.description} />
      <Header />
      <Banner
        image={`${router.basePath}/assets/images/banner1.png`}
        imageAlt="Banner"
      />
      <section className="p-6">{children}</section>
      <Footer />
    </main>
  );
}
