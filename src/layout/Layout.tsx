import { Meta } from "./Meta";
import { AppConfig } from "@/utils/AppConfig";
import { Footer } from "@/components/Footer";
import Banner from "@/components/Banner";
import Header from "@/components/Header";

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <main className="text-gray-700 h-screen">
      <Meta title={AppConfig.title} description={AppConfig.description} />
      <Header />
      <Banner 
        image="/assets/images/banner1.png"
        imageAlt="Banner" 
      />
      <section className="p-6">
        {children}
      </section>
      <Footer />
    </main>
  );
}