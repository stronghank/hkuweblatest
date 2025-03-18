import { signIn } from "next-auth/react";
import { useRouter } from "next/router";
import { ReactNode } from "react";

const Banner = () => {
    const router = useRouter();

    return (
        <section className="hero-section relative overflow-hidden h-[70vh]">
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: `url(${router.basePath}/assets/images/banner1.png)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "120%",
                    top: "-20%",
                }}
            >
                <div className="absolute inset-0 bg-black bg-opacity-60"></div>
            </div>

            <div className="relative z-10 container mx-auto max-w-6xl h-full flex flex-col justify-center px-4">
                <div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Empowering Collaborative Research at HKUMed
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 mb-8">
                        Discover, Share, and Innovate with Centralized Research
                        Data
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Banner;
