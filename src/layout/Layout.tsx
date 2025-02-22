import { Meta } from "./Meta";
import { Hero } from "@/templates/Hero";
import { AppConfig } from "@/utils/AppConfig";
import { Footer } from "@/templates/Footer";

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <div className="bg-teal-700 p-6 text-gray-700 h-screen">
      <div className="container mx-auto flex flex-col">
        <Meta title={AppConfig.title} description={AppConfig.description} />
        <Hero />
        {children}
        <Footer />
      </div>
    </div>
  );
}