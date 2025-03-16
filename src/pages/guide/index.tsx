import WithAuth from "@/components/shared/WithAuth";
import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import FAQItem from "@/components/guide/FAQItem";
import RecommendationTip from "@/components/guide/RecommendationTip";
import VideoCard from "@/components/guide/VideoCard";
import PageHeader from "@/components/shared/PageHeader";

// 参数
const title = "Useful Guides"; // 页面标题
const subtitle = "Helpful resources for researchers and system administrators"; // 页面副标题

const UsefulGuide = () => {
    const [activeTab, setActiveTab] = useState<string>("researcher");
    const [activeSubTab, setActiveSubTab] = useState<string>("tutorialVideos");
    const [faqIndex, setFaqIndex] = useState<number | null>(null);

    const mainTabs = [
        {
            name: "Researcher",
            value: "researcher",
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                </svg>
            ),
        },
        {
            name: "System Administrator",
            value: "admin",
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                </svg>
            ),
        },
    ];

    const subTabs: Record<
        string,
        { name: string; value: string; icon: JSX.Element }[]
    > = {
        researcher: [
            {
                name: "Tutorial Videos",
                value: "tutorialVideos",
                icon: (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                    </svg>
                ),
            },
            {
                name: "User Guides",
                value: "userGuides",
                icon: (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                        />
                    </svg>
                ),
            },
            {
                name: "FAQs",
                value: "faqs",
                icon: (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0116 0z"
                        />
                    </svg>
                ),
            },
        ],
        admin: [
            {
                name: "Tutorial Videos",
                value: "tutorialVideos",
                icon: (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                    </svg>
                ),
            },
            {
                name: "User Guides",
                value: "userGuides",
                icon: (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                        />
                    </svg>
                ),
            },
            {
                name: "FAQs",
                value: "faqs",
                icon: (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0116 0z"
                        />
                    </svg>
                ),
            },
        ],
    };

    const researcherFaqs = [
        {
            question: "How do I search for specific datasets?",
            answer: "You can use the search functionality on the Library Collection page. Enter keywords related to the dataset you're looking for, or use the advanced filters to narrow down by title, author, year, or department.",
        },
        {
            question: "Can I download datasets for offline analysis?",
            answer: "Yes, once you have access to a dataset, you can download it for offline analysis. Look for the download button on the dataset detail page. Note that usage restrictions may apply depending on the dataset's license.",
        },
        {
            question: "How do I request access to a restricted dataset?",
            answer: "Navigate to the dataset's detail page and click the 'Request Access' button. You'll need to provide a reason for your request and agree to the terms of use. The dataset owner will review your request and grant access if approved.",
        },
        {
            question: "How should I cite data from this repository?",
            answer: "Each dataset has a recommended citation format available on its detail page. Generally, include the authors, year, dataset title, repository name, and DOI in your citation.",
        },
    ];

    const adminFaqs = [
        {
            question: "How do I add new users to the system?",
            answer: "Navigate to the User Management page in the admin dashboard. Click 'Add New User' and fill out the required information. You can assign appropriate roles and permissions during this process.",
        },
        {
            question: "How do I update dataset metadata?",
            answer: "From the dataset management page, locate the dataset you want to update and click 'Edit'. You can modify metadata fields as needed and save your changes. Remember to maintain accurate and complete information.",
        },
        {
            question: "How do I manage access requests?",
            answer: "Access requests appear in the 'Pending Requests' section of the admin dashboard. Review each request and either approve or deny access. You can also add comments explaining your decision.",
        },
        {
            question: "How can I generate usage reports?",
            answer: "Navigate to the Reports section in the admin dashboard. Select the type of report you want to generate (e.g., downloads, user activity), set your date range, and click 'Generate Report'. You can export reports in various formats.",
        },
    ];

    const researcherTutorialVideoLinks = [
        {
            title: "Searching Datasets",
            subtitle: "Learn how to find and filter data effectively",
            description:
                "This tutorial demonstrates the advanced search features and filtering options available for finding relevant research data quickly.",
            videoUrl: "path_to_your_video_1.mp4",
            duration: "5:23",
            updated: "Jan 2023",
        },
        {
            title: "Data Management",
            subtitle: "How to manage your research data properly",
            description:
                "Learn best practices for organizing, documenting, and sharing your research data with colleagues and the broader scientific community.",
            videoUrl: "path_to_your_video_2.mp4",
            duration: "8:47",
            updated: "Mar 2023",
        },
        {
            title: "Citation & Attribution",
            subtitle: "Properly cite and attribute research data",
            description:
                "This tutorial covers how to correctly cite datasets in your publications and ensure proper attribution for data creators.",
            videoUrl: "path_to_your_video_3.mp4",
            duration: "4:15",
            updated: "Feb 2023",
        },
    ];

    const adminTutorialVideoLinks = [
        {
            title: "User Management",
            subtitle: "Managing user accounts and permissions",
            description:
                "Learn how to create, manage, and monitor user accounts, assign roles, and handle permission requests effectively.",
            videoUrl: "path_to_your_video_4.mp4",
            duration: "6:34",
            updated: "May 2023",
        },
        {
            title: "System Reports",
            subtitle: "Generating and analyzing system reports",
            description:
                "This tutorial demonstrates how to generate various system reports, interpret usage analytics, and export data for further analysis.",
            videoUrl: "path_to_your_video_5.mp4",
            duration: "5:48",
            updated: "Mar 2023",
        },
        {
            title: "Metadata Management",
            subtitle: "Updating and maintaining dataset metadata",
            description:
                "Learn how to edit metadata fields, update descriptions, and ensure accurate information for all datasets in the repository.",
            videoUrl: "path_to_your_video_6.mp4",
            duration: "7:12",
            updated: "Apr 2023",
        },
    ];

    const content: Record<string, Record<string, JSX.Element>> = {
        researcher: {
            tutorialVideos: (
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Tutorial Videos for Researchers
                    </h2>
                    <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                        {researcherTutorialVideoLinks.map((video, index) => (
                            <VideoCard key={index} {...video} />
                        ))}
                    </div>
                </div>
            ),
            userGuides: (
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        User Guides for Researchers
                    </h2>
                    <p className="mb-6 text-gray-600">
                        These comprehensive guides provide detailed instructions
                        and best practices for working with the HKU Med Research
                        Archive.
                    </p>
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                                        Guide
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                                        Description
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                                        Format
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                                        Download
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">
                                        Getting Started Guide
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        Introduction to the platform and basic
                                        functionality
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        PDF (2.3 MB)
                                    </td>
                                    <td className="px-6 py-4">
                                        <a
                                            href="path_to_getting_started_guide.pdf"
                                            className="inline-flex items-center text-teal-600 hover:text-teal-800"
                                            download
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5 mr-2"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                                />
                                            </svg>
                                            Download
                                        </a>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">
                                        Advanced Search Techniques
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        Detailed search and filter methods for
                                        finding specific datasets
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        PDF (1.8 MB)
                                    </td>
                                    <td className="px-6 py-4">
                                        <a
                                            href="path_to_advanced_search_guide.pdf"
                                            className="inline-flex items-center text-teal-600 hover:text-teal-800"
                                            download
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5 mr-2"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                                />
                                            </svg>
                                            Download
                                        </a>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">
                                        Data Management Best Practices
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        Guidelines for organizing and managing
                                        research data
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        PDF (3.1 MB)
                                    </td>
                                    <td className="px-6 py-4">
                                        <a
                                            href="path_to_data_management_guide.pdf"
                                            className="inline-flex items-center text-teal-600 hover:text-teal-800"
                                            download
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5 mr-2"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                                />
                                            </svg>
                                            Download
                                        </a>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">
                                        Publishing Your Research Data
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        Steps to prepare and publish your
                                        research data
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        PDF (2.7 MB)
                                    </td>
                                    <td className="px-6 py-4">
                                        <a
                                            href="path_to_publishing_guide.pdf"
                                            className="inline-flex items-center text-teal-600 hover:text-teal-800"
                                            download
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5 mr-2"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                                />
                                            </svg>
                                            Download
                                        </a>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            ),
            faqs: (
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Frequently Asked Questions for Researchers
                    </h2>
                    <div className="space-y-4">
                        {researcherFaqs.map((faq, index) => (
                            <FAQItem
                                key={index}
                                index={index}
                                faq={faq}
                                faqIndex={faqIndex}
                                setFaqIndex={setFaqIndex}
                            />
                        ))}
                    </div>

                    <RecommendationTip />
                </div>
            ),
        },
        admin: {
            tutorialVideos: (
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Tutorial Videos for Administrators
                    </h2>
                    <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                        {adminTutorialVideoLinks.map((video, index) => (
                            <VideoCard key={index} {...video} />
                        ))}
                    </div>
                </div>
            ),
            userGuides: (
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Administrator Guides
                    </h2>
                    <p className="mb-6 text-gray-600">
                        These detailed guides cover administrative tasks and
                        procedures for managing the HKU Med Research Archive
                        system.
                    </p>
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                                        Guide
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                                        Description
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                                        Format
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                                        Download
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">
                                        User Management Guide
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        Instructions for managing user accounts
                                        and permissions
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        PDF (2.5 MB)
                                    </td>
                                    <td className="px-6 py-4">
                                        <a
                                            href="path_to_user_management_guide.pdf"
                                            className="inline-flex items-center text-indigo-600 hover:text-indigo-800"
                                            download
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5 mr-2"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                                />
                                            </svg>
                                            Download
                                        </a>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">
                                        System Configuration Guide
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        Detailed steps for configuring system
                                        settings
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        PDF (3.0 MB)
                                    </td>
                                    <td className="px-6 py-4">
                                        <a
                                            href="path_to_system_configuration_guide.pdf"
                                            className="inline-flex items-center text-indigo-600 hover:text-indigo-800"
                                            download
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5 mr-2"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                                />
                                            </svg>
                                            Download
                                        </a>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">
                                        Data Security Best Practices
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        Guidelines for ensuring data security
                                        and privacy
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        PDF (2.8 MB)
                                    </td>
                                    <td className="px-6 py-4">
                                        <a
                                            href="path_to_data_security_guide.pdf"
                                            className="inline-flex items-center text-indigo-600 hover:text-indigo-800"
                                            download
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5 mr-2"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                                />
                                            </svg>
                                            Download
                                        </a>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">
                                        System Maintenance Guide
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        Procedures for regular system
                                        maintenance
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        PDF (3.2 MB)
                                    </td>
                                    <td className="px-6 py-4">
                                        <a
                                            href="path_to_system_maintenance_guide.pdf"
                                            className="inline-flex items-center text-indigo-600 hover:text-indigo-800"
                                            download
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5 mr-2"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                                />
                                            </svg>
                                            Download
                                        </a>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            ),
            faqs: (
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Frequently Asked Questions for Administrators
                    </h2>
                    <div className="space-y-4">
                        {adminFaqs.map((faq, index) => (
                            <FAQItem
                                key={index}
                                index={index}
                                faq={faq}
                                faqIndex={faqIndex}
                                setFaqIndex={setFaqIndex}
                            />
                        ))}
                    </div>

                    <RecommendationTip />
                </div>
            ),
        },
    };

    return (
        <div className="w-full bg-white p-4 text-gray-700 py-8 px-8 sm:px-6 lg:px-8">
            <Head>
                <title>Guidelines & Useful Materials</title>
            </Head>

            <PageHeader title={title} subtitle={subtitle} />

            <div className=" mx-auto">
                {/* Main Tabs */}
                <div className="mb-6 flex space-x-4 ">
                    {mainTabs.map((tab) => (
                        <button
                            key={tab.value}
                            aria-pressed={activeTab === tab.value}
                            className={`px-4 py-2 rounded-md hover:text-teal-200 transition-colors duration-200 ${
                                activeTab === tab.value
                                    ? "border-b-2 border-teal-200"
                                    : ""
                            }`}
                            onClick={() => {
                                setActiveTab(tab.value);
                                setActiveSubTab("tutorialVideos"); // Reset to default sub-tab
                                setFaqIndex(null); // Reset FAQ index
                            }}
                        >
                            <div className="flex items-center">
                                {tab.icon}
                                {tab.name}
                            </div>
                        </button>
                    ))}
                </div>
                {/* Sub Tabs */}
                <div className="mb-6 flex space-x-4">
                    {subTabs[activeTab]?.map((subTab) => (
                        <button
                            key={subTab.value}
                            aria-pressed={activeSubTab === subTab.value}
                            className={`px-4 py-2 rounded-md hover:text-teal-200 transition-colors duration-200 ${
                                activeSubTab === subTab.value
                                    ? "border-b-2 border-teal-200"
                                    : ""
                            }`}
                            onClick={() => {
                                setActiveSubTab(subTab.value);
                                setFaqIndex(null); // Reset FAQ index
                            }}
                        >
                            <div className="flex items-center">
                                {subTab.icon}
                                {subTab.name}
                            </div>
                        </button>
                    )) || null}
                </div>
                {/* Content Display */}
                <div className="rounded-lg py-4 text-white">
                    {content[activeTab]?.[activeSubTab] || (
                        <p>No content available.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WithAuth(UsefulGuide);
