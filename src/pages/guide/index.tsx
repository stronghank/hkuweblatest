import WithAuth from "@/components/WithAuth";
import { useState } from "react";
import Head from "next/head";
import Link from "next/link";

const UsefulGuide = () => {
  const [activeTab, setActiveTab] = useState<string>('researcher');
  const [activeSubTab, setActiveSubTab] = useState<string>('tutorialVideos');
  const [faqIndex, setFaqIndex] = useState<number | null>(null);

  const mainTabs = [
    { 
      name: 'Researcher', 
      value: 'researcher',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ) 
    },
    { 
      name: 'System Administrator', 
      value: 'admin',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
  ];

  const subTabs: Record<string, { name: string; value: string; icon: JSX.Element }[]> = {
    researcher: [
      { 
        name: 'Tutorial Videos', 
        value: 'tutorialVideos',
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        )
      },
      { 
        name: 'User Guides', 
        value: 'userGuides',
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        )
      },
      { 
        name: 'FAQs', 
        value: 'faqs',
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0116 0z" />
          </svg>
        )
      },
    ],
    admin: [
      { 
        name: 'Tutorial Videos', 
        value: 'tutorialVideos',
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        )
      },
      { 
        name: 'User Guides', 
        value: 'userGuides',
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        )
      },
      { 
        name: 'FAQs', 
        value: 'faqs',
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0116 0z" />
          </svg>
        )
      },
    ],
  };

  const researcherFaqs = [
    {
      "question": "How do I search for specific datasets?",
      "answer": "You can use the search functionality on the Library Collection page. Enter keywords related to the dataset you're looking for, or use the advanced filters to narrow down by title, author, year, or department."
    },
    {
      "question": "Can I download datasets for offline analysis?",
      "answer": "Yes, once you have access to a dataset, you can download it for offline analysis. Look for the download button on the dataset detail page. Note that usage restrictions may apply depending on the dataset's license."
    },
    {
      "question": "How do I request access to a restricted dataset?",
      "answer": "Navigate to the dataset's detail page and click the 'Request Access' button. You'll need to provide a reason for your request and agree to the terms of use. The dataset owner will review your request and grant access if approved."
    },
    {
      "question": "How should I cite data from this repository?",
      "answer": "Each dataset has a recommended citation format available on its detail page. Generally, include the authors, year, dataset title, repository name, and DOI in your citation."
    }
  ];

  const adminFaqs = [
    {
      question: "How do I add new users to the system?",
      answer: "Navigate to the User Management page in the admin dashboard. Click 'Add New User' and fill out the required information. You can assign appropriate roles and permissions during this process."
    },
    {
      question: "How do I update dataset metadata?",
      answer: "From the dataset management page, locate the dataset you want to update and click 'Edit'. You can modify metadata fields as needed and save your changes. Remember to maintain accurate and complete information."
    },
    {
      question: "How do I manage access requests?",
      answer: "Access requests appear in the 'Pending Requests' section of the admin dashboard. Review each request and either approve or deny access. You can also add comments explaining your decision."
    },
    {
      question: "How can I generate usage reports?",
      answer: "Navigate to the Reports section in the admin dashboard. Select the type of report you want to generate (e.g., downloads, user activity), set your date range, and click 'Generate Report'. You can export reports in various formats."
    },
  ];

  const content: Record<string, Record<string, JSX.Element>> = {
    researcher: {
      tutorialVideos: (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Tutorial Videos for Researchers</h2>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-lg shadow-md bg-white">
              <div className="px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 ">
                <h3 className="font-bold text-lg">Searching Datasets</h3>
                <p className="text-sm opacity-80">Learn how to find and filter data effectively</p>
              </div>
              <div className="p-6">
                <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
                  <video controls className="w-full h-full object-cover">
                    <source src="path_to_your_video_1.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  This tutorial demonstrates the advanced search features and filtering options available for finding relevant research data quickly.
                </p>
                <div className="mt-4 flex items-center">
                  <span className="text-xs text-gray-500 mr-4">Duration: 5:23</span>
                  <span className="text-xs bg-teal-100 text-teal-800 px-2 py-1 rounded">Updated: Jan 2023</span>
                </div>
              </div>
            </div>
            
            <div className="overflow-hidden rounded-lg shadow-md bg-white">
              <div className="px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 ">
                <h3 className="font-bold text-lg">Data Management</h3>
                <p className="text-sm opacity-80">How to manage your research data properly</p>
              </div>
              <div className="p-6">
                <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
                  <video controls className="w-full h-full object-cover">
                    <source src="path_to_your_video_2.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  Learn best practices for organizing, documenting, and sharing your research data with colleagues and the broader scientific community.
                </p>
                <div className="mt-4 flex items-center">
                  <span className="text-xs text-gray-500 mr-4">Duration: 8:47</span>
                  <span className="text-xs bg-teal-100 text-teal-800 px-2 py-1 rounded">Updated: Mar 2023</span>
                </div>
              </div>
            </div>
            
            <div className="overflow-hidden rounded-lg shadow-md bg-white">
              <div className="px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 ">
                <h3 className="font-bold text-lg">Citation & Attribution</h3>
                <p className="text-sm opacity-80">Properly cite and attribute research data</p>
              </div>
              <div className="p-6">
                <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
                  <video controls className="w-full h-full object-cover">
                    <source src="path_to_your_video_3.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  This tutorial covers how to correctly cite datasets in your publications and ensure proper attribution for data creators.
                </p>
                <div className="mt-4 flex items-center">
                  <span className="text-xs text-gray-500 mr-4">Duration: 4:15</span>
                  <span className="text-xs bg-teal-100 text-teal-800 px-2 py-1 rounded">Updated: Feb 2023</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
      userGuides: (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">User Guides for Researchers</h2>
          <p className="mb-6 text-gray-600">
            These comprehensive guides provide detailed instructions and best practices for working with the HKU Med Research Archive.
          </p>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Guide</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Format</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">Getting Started Guide</td>
                  <td className="px-6 py-4 text-gray-600">Introduction to the platform and basic functionality</td>
                  <td className="px-6 py-4 text-gray-600">PDF (2.3 MB)</td>
                  <td className="px-6 py-4">
                    <a
                      href="path_to_getting_started_guide.pdf"
                      className="inline-flex items-center text-teal-600 hover:text-teal-800"
                      download
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">Advanced Search Techniques</td>
                  <td className="px-6 py-4 text-gray-600">Detailed search and filter methods for finding specific datasets</td>
                  <td className="px-6 py-4 text-gray-600">PDF (1.8 MB)</td>
                  <td className="px-6 py-4">
                    <a
                      href="path_to_advanced_search_guide.pdf"
                      className="inline-flex items-center text-teal-600 hover:text-teal-800"
                      download
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">Data Management Best Practices</td>
                  <td className="px-6 py-4 text-gray-600">Guidelines for organizing and managing research data</td>
                  <td className="px-6 py-4 text-gray-600">PDF (3.1 MB)</td>
                  <td className="px-6 py-4">
                    <a
                      href="path_to_data_management_guide.pdf"
                      className="inline-flex items-center text-teal-600 hover:text-teal-800"
                      download
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">Publishing Your Research Data</td>
                  <td className="px-6 py-4 text-gray-600">Steps to prepare and publish your research data</td>
                  <td className="px-6 py-4 text-gray-600">PDF (2.7 MB)</td>
                  <td className="px-6 py-4">
                    <a
                      href="path_to_publishing_guide.pdf"
                      className="inline-flex items-center text-teal-600 hover:text-teal-800"
                      download
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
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
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions for Researchers</h2>
          <div className="space-y-4">
            {researcherFaqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                <button
                  className="w-full px-6 py-4 text-left focus:outline-none"
                  onClick={() => setFaqIndex(faqIndex === index ? null : index)}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-800">{faq.question}</h3>
                    <div className={`transition-transform duration-200 ${faqIndex === index ? 'rotate-180 transform' : ''}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </button>
                <div className={`transition-all duration-200 ease-in-out ${faqIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                  <div className="px-6 pb-4 text-gray-600 bg-gray-50 border-t border-gray-100">
                    <p className="pt-4">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-800">
                  Can&apos;t find what you&apos;re looking for? Please <Link href="/contact" className="font-medium underline">contact us</Link> for further assistance.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    admin: {
      tutorialVideos: (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Tutorial Videos for Administrators</h2>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-lg shadow-md bg-white">
              <div className="px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 ">
                <h3 className="font-bold text-lg">System Administration</h3>
                <p className="text-sm opacity-80">Learn key administrative functions</p>
              </div>
              <div className="p-6">
                <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
                  <video controls className="w-full h-full object-cover">
                    <source src="path_to_admin_video_1.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  This video walks through the main administrative functions available to system administrators, including user management and permission settings.
                </p>
                <div className="mt-4 flex items-center">
                  <span className="text-xs text-gray-500 mr-4">Duration: 7:12</span>
                  <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">Updated: Apr 2023</span>
                </div>
              </div>
            </div>
            
            <div className="overflow-hidden rounded-lg shadow-md bg-white">
              <div className="px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 ">
                <h3 className="font-bold text-lg">User Management</h3>
                <p className="text-sm opacity-80">Managing user accounts and permissions</p>
              </div>
              <div className="p-6">
                <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
                  <video controls className="w-full h-full object-cover">
                    <source src="path_to_admin_video_2.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  Learn how to create, manage, and monitor user accounts, assign roles, and handle permission requests effectively.
                </p>
                <div className="mt-4 flex items-center">
                  <span className="text-xs text-gray-500 mr-4">Duration: 6:34</span>
                  <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">Updated: May 2023</span>
                </div>
              </div>
            </div>
            
            <div className="overflow-hidden rounded-lg shadow-md bg-white">
              <div className="px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 ">
                <h3 className="font-bold text-lg">System Reports</h3>
                <p className="text-sm opacity-80">Generating and analyzing system reports</p>
              </div>
              <div className="p-6">
                <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
                  <video controls className="w-full h-full object-cover">
                    <source src="path_to_admin_video_3.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  This tutorial demonstrates how to generate various system reports, interpret usage analytics, and export data for further analysis.
                </p>
                <div className="mt-4 flex items-center">
                  <span className="text-xs text-gray-500 mr-4">Duration: 5:48</span>
                  <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">Updated: Mar 2023</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
      userGuides: (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Administrator Guides</h2>
          <p className="mb-6 text-gray-600">
            These detailed guides cover administrative tasks and procedures for managing the HKU Med Research Archive system.
          </p>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Guide</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Format</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">User Management Guide</td>
                  <td className="px-6 py-4 text-gray-600">Instructions for managing user accounts and permissions</td>
                  <td className="px-6 py-4 text-gray-600">PDF (2.5 MB)</td>
                  <td className="px-6 py-4">
                    <a
                      href="path_to_user_management_guide.pdf"
                      className="inline-flex items-center text-indigo-600 hover:text-indigo-800"
                      download
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">System Configuration Guide</td>
                  <td className="px-6 py-4 text-gray-600">Detailed steps for configuring system settings</td>
                  <td className="px-6 py-4 text-gray-600">PDF (3.0 MB)</td>
                  <td className="px-6 py-4">
                    <a
                      href="path_to_system_configuration_guide.pdf"
                      className="inline-flex items-center text-indigo-600 hover:text-indigo-800"
                      download
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">Data Security Best Practices</td>
                  <td className="px-6 py-4 text-gray-600">Guidelines for ensuring data security and privacy</td>
                  <td className="px-6 py-4 text-gray-600">PDF (2.8 MB)</td>
                  <td className="px-6 py-4">
                    <a
                      href="path_to_data_security_guide.pdf"
                      className="inline-flex items-center text-indigo-600 hover:text-indigo-800"
                      download
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">System Maintenance Guide</td>
                  <td className="px-6 py-4 text-gray-600">Procedures for regular system maintenance</td>
                  <td className="px-6 py-4 text-gray-600">PDF (3.2 MB)</td>
                  <td className="px-6 py-4">
                    <a
                      href="path_to_system_maintenance_guide.pdf"
                      className="inline-flex items-center text-indigo-600 hover:text-indigo-800"
                      download
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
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
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions for Administrators</h2>
          <div className="space-y-4">
            {adminFaqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                <button
                  className="w-full px-6 py-4 text-left focus:outline-none"
                  onClick={() => setFaqIndex(faqIndex === index ? null : index)}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-800">{faq.question}</h3>
                    <div className={`transition-transform duration-200 ${faqIndex === index ? 'rotate-180 transform' : ''}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </button>
                <div className={`transition-all duration-200 ease-in-out ${faqIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                  <div className="px-6 pb-4 text-gray-600 bg-gray-50 border-t border-gray-100">
                    <p className="pt-4">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-800">
                  Can&apos;t find what you&apos;re looking for? Please <Link href="/contact" className="font-medium underline">contact us</Link> for further assistance.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  };

  return (
    <div className="w-full bg-white p-4 text-gray-700">
      <Head>
        <title>Guidelines & Useful Materials</title>
      </Head>
      <div className="container mx-auto">
        <h1 className="my-6 text-2xl font-bold text-gray-800">
          Guidelines & Useful Materials
        </h1>
        {/* Main Tabs */}
        <div className="mb-6 flex space-x-4 ">
          {mainTabs.map((tab) => (
            <button
              key={tab.value}
              aria-selected={activeTab === tab.value}
              className={`px-4 py-2 rounded-md hover:text-teal-200 transition-colors duration-200 ${
                activeTab === tab.value ? 'border-b-2 border-teal-200' : ''
              }`}
              onClick={() => {
                setActiveTab(tab.value);
                setActiveSubTab('tutorialVideos'); // Reset to default sub-tab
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
              aria-selected={activeSubTab === subTab.value}
              className={`px-4 py-2 rounded-md hover:text-teal-200 transition-colors duration-200 ${
                activeSubTab === subTab.value ? 'border-b-2 border-teal-200' : ''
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
          {content[activeTab]?.[activeSubTab] || <p>No content available.</p>}
        </div>
      </div>
    </div>
  );
}

export default WithAuth(UsefulGuide);
