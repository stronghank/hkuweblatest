import { useRouter } from "next/router";
import WithAuth from "@/components/shared/WithAuth";
import { signIn } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Button from "@/components/shared/Button";

const Index = () => {
    const router = useRouter();
    const parallaxRef = useRef<HTMLDivElement>(null);
    const parallaxEfficiency = 0.5; // parallax effect efficiency [0 - 1]
    const [searchTerm, setSearchTerm] = useState("");

    // 处理视差滚动效果
    useEffect(() => {
        const handleScroll = () => {
            if (parallaxRef.current) {
                const scrollPosition = window.scrollY;
                parallaxRef.current.style.transform = `translateY(${scrollPosition * parallaxEfficiency}px)`;
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleExploreDatasets = () => {
        router.push("/collection");
    };

    const handleJoinCollaboration = () => {
        router.push("/contact");
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            router.push(`/collection?search=${encodeURIComponent(searchTerm)}`);
        }
    };

    return (
        <div className="landing-page">
            {/* HERO */}
            <section className="hero-section relative overflow-hidden h-[70vh]">
                <div
                    ref={parallaxRef}
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage: `url(${router.basePath}/assets/images/banner1.png)`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        height: "120%",
                        top: "-20%",
                    }}
                >
                    {/* BLACK MASK */}
                    <div className="absolute inset-0 bg-black bg-opacity-60"></div>
                </div>

                {/* CONTENT */}
                <div className="relative z-10 container mx-auto max-w-6xl h-full flex flex-col justify-center px-4">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Empowering Collaborative Research at HKUMed
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 mb-8">
                            Discover, Share, and Innovate with Centralized
                            Research Data
                        </p>
                        <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
                            <Button
                                variant="primary"
                                onClick={handleExploreDatasets}
                            >
                                Explore Datasets Now
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={handleJoinCollaboration}
                            >
                                Join the Collaboration
                            </Button>
                        </div>
                    </div>
                </div>

                {/* SCROLL INDICATOR */}
                <div className="absolute hidden sm:block bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                    </svg>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="py-16 bg-white px-4">
                <div className="container mx-auto max-w-4xl">
                    <div className="text-center mb-8">
                        <p className="text-gray-700 text-lg">
                            HKUMed Research Catalogue is the{" "}
                            <strong>
                                core research collaboration platform
                            </strong>{" "}
                            of the University of Hong Kong Faculty of Medicine,
                            dedicated to centralizing cross-disciplinary
                            datasets, promoting knowledge sharing and innovative
                            collaboration among researchers. Whether you&apos;re
                            looking for clinical data, bioinformatics resources,
                            or hoping to share your research results, this is
                            your starting point.
                        </p>
                    </div>
                </div>
            </section>

            {/* CORE FEATURE SECTION */}
            <section className="py-16 bg-gray-50 px-4">
                <div className="container mx-auto max-w-6xl">
                    <h2 className="text-3xl font-bold text-center text-teal-800 mb-12">
                        Why Use the HKUMed Research Catalogue?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
                            <div className="text-teal-600 mb-4">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-12 w-12"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-800">
                                Cross-Disciplinary Collaboration
                            </h3>
                            <p className="text-gray-600">
                                Through transparent dataset descriptions and
                                metadata, break down disciplinary barriers and
                                discover potential collaboration opportunities.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
                            <div className="text-teal-600 mb-4">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-12 w-12"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-800">
                                Intelligent Search
                            </h3>
                            <p className="text-gray-600">
                                From sample size to data source,
                                multi-dimensional filtering helps you quickly
                                locate target resources.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
                            <div className="text-teal-600 mb-4">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-12 w-12"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-800">
                                Efficient Management
                            </h3>
                            <p className="text-gray-600">
                                Support for batch import and Excel export makes
                                data management easier.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SERACH SECTION */}
            <section className="py-16 bg-white px-4">
                <div className="container mx-auto max-w-4xl">
                    <div className="relative mb-8">
                        {/* TODO: 后续直接将主页面的搜索结果带到 collection page */}
                        <input
                            type="text"
                            placeholder="Search datasets by keyword, PI, or department..."
                            className="text-xs sm:text-base w-full py-4 px-6 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-md"
                            onChange={handleSearchChange}
                            onKeyDown={handleKeyDown}
                            value={searchTerm}
                        />
                        <button
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-medium py-2 px-2 sm:px-6 rounded-full transition duration-300"
                            onClick={() =>
                                router.push(
                                    `/collection?search=${encodeURIComponent(searchTerm)}`
                                )
                            }
                        >
                            Search
                        </button>
                    </div>

                    {/* TODO: 添加标签搜索功能 */}
                    <div className="text-center">
                        <h3 className="font-medium text-gray-700 mb-4">
                            Popular Tags:
                        </h3>
                        <div className="flex flex-wrap justify-center gap-2">
                            {[
                                "Clinical Trials",
                                "Genomics",
                                "Public Health",
                                "Neuroscience",
                                "Cancer Research",
                                "Epidemiology",
                                "Biostatistics",
                                "Medical Imaging",
                                "COVID-19",
                                "Proteomics",
                            ].map((tag) => (
                                <span
                                    key={tag}
                                    className="bg-gray-100 hover:bg-teal-100 text-gray-800 px-3 py-1 rounded-full text-sm cursor-pointer transition duration-300"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* STATISTIC SECTION */}
            <section className="py-16 bg-teal-50 px-4">
                <div className="container mx-auto max-w-6xl">
                    <h2 className="text-3xl font-bold text-center text-teal-800 mb-12">
                        Growing Resources for Your Research
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        <div className="bg-white p-8 rounded-lg shadow-md text-center">
                            <div className="text-5xl font-bold text-teal-600 mb-2">
                                2,000+
                            </div>
                            <p className="text-gray-600">Datasets Cataloged</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-md text-center">
                            <div className="text-5xl font-bold text-teal-600 mb-2">
                                30+
                            </div>
                            <p className="text-gray-600">
                                HKUMed Departments Covered
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-md text-center">
                            <div className="text-5xl font-bold text-teal-600 mb-2">
                                100+
                            </div>
                            <p className="text-gray-600">
                                Renowned Researchers involved
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 
            <section className="py-16 bg-white px-4">
                <div className="container mx-auto max-w-6xl">
                    <h2 className="text-3xl font-bold text-center text-teal-800 mb-12">
                        Meet the RDC Workgroup Leads
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-32 h-32 rounded-full mx-auto bg-gray-300 mb-4 overflow-hidden shadow-lg">
                                <Image
                                    src={`${router.basePath}/assets/images/AliceWong.png`}
                                    alt="Dr. Alice Wong"
                                    width={404}
                                    height={404}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-xl font-bold mb-1">
                                Dr. Alice Wong
                            </h3>
                            <p className="text-gray-500 mb-3">Project Lead</p>
                            <p className="text-gray-600">
                                Driving data sharing and interdisciplinary
                                innovation.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-32 h-32 rounded-full mx-auto bg-gray-300 mb-4 overflow-hidden shadow-lg">
                                <Image
                                    src={`${router.basePath}/assets/images/JohnLee.png`}
                                    alt="Prof. John Lee"
                                    width={380}
                                    height={380}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-xl font-bold mb-1">
                                Prof. John Lee
                            </h3>
                            <p className="text-gray-500 mb-3">
                                Technical Director
                            </p>
                            <p className="text-gray-600">
                                Ensuring efficient and stable platform
                                operation.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-32 h-32 rounded-full mx-auto bg-gray-300 mb-4 overflow-hidden shadow-lg">
                                <Image
                                    src={`${router.basePath}/assets/images/TinaChen.png`}
                                    alt="Ms. Tina Chen"
                                    width={380}
                                    height={380}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-xl font-bold mb-1">
                                Ms. Tina Chen
                            </h3>
                            <p className="text-gray-500 mb-3">
                                User Support Manager
                            </p>
                            <p className="text-gray-600">
                                Providing around-the-clock usage guidance for
                                you.
                            </p>
                        </div>
                    </div>

                    <div className="text-center mt-12">
                        <p className="text-lg text-teal-700 font-medium">
                            Join the HKUMed research community now and start
                            your collaboration journey!
                        </p>
                    </div>
                </div>
            </section>TEAM SECTION */}
        </div>
    );
};

export default WithAuth(Index);
