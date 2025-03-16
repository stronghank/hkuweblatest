import { toast } from "react-toastify";
import Button from "../shared/Button";
import { Department } from "@/types/department";
import { useEffect, useState } from "react";
import { FormData } from "@/types/source";
import EditableSelect from "../shared/EditableSelect";

interface FormSectionProps {
    data: FormData;
    setData: React.Dispatch<React.SetStateAction<FormData>>;
    goBackToSearch: () => void;
}

const FormSection = ({ data, setData, goBackToSearch }: FormSectionProps) => {
    const [departments, setDepartments] = useState<Department[]>([]);

    // 获取部门列表
    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_SUB_PATH}/api/department`
                ); // Adjust the API endpoint as needed
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                const data: Department[] = await response.json();
                setDepartments(data);
            } catch (error) {
                console.error("Error fetching departments:", error);
            }
        };

        fetchDepartments();
    }, []);

    const handleFormChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;
        setData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const addAuthor = (e: React.MouseEvent) => {
        e.preventDefault();

        if (data.authorName) {
            setData((prevData) => ({
                ...prevData,
                authorsList: [...prevData.authorsList, data.authorName],
                authorName: "",
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_SUB_PATH}/api/collection`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        index: data.index,
                        journal: data.journal,
                        title: data.title,
                        year: parseInt(data.year, 10), // Ensure year is a number
                        abstract: data.abstract,
                        principalInvestigator: data.principalInvestigator,
                        piDepartment: data.piDepartment,
                        piRemarks: data.piRemarks,
                        dataSource: data.dataSource,
                        population: data.population,
                        sampleSize: data.sampleSize,
                        remark: data.remark,
                        doi: data.doi,
                        authors: data.authorsList,
                    }),
                }
            );

            if (response.ok) {
                const result = await response.json();
                console.log("Data saved successfully:", result);
                toast.success("Data saved successfully!"); // Show success message
                // Optionally reset the form or show a success message
                setData({
                    index: "",
                    journal: "",
                    title: "",
                    year: "",
                    abstract: "",
                    principalInvestigator: "",
                    piDepartment: "",
                    piRemarks: "",
                    dataSource: "",
                    population: "",
                    sampleSize: "",
                    remark: "",
                    doi: "",
                    authorName: "",
                    authorEmail: "",
                    authorsList: [],
                });
            } else {
                console.error(
                    "Failed to save data",
                    response.status,
                    response.statusText
                );
                toast.error("Failed to save data. Please try again."); // Show error message
            }
        } catch (error) {
            console.error("Error while saving data:", error);
        }
    };

    const removeAuthor = (index: number) => {
        const updatedAuthors = [...data.authorsList];
        updatedAuthors.splice(index, 1);
        setData((prev) => ({ ...prev, authorsList: updatedAuthors }));
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white shadow rounded-lg overflow-hidden container mx-auto p-4" // added container and padding for responsiveness
        >
            <div className="px-4 sm:px-6 py-5 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-center">
                <div className="mb-4 sm:mb-0">
                    <h2 className="text-lg font-medium text-gray-800">
                        Research Information
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Fields marked with an asterisk (*) are required
                    </p>
                </div>
                <button
                    type="button"
                    onClick={goBackToSearch}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-md font-medium shadow-sm transition-colors text-sm"
                >
                    New Search
                </button>
            </div>

            {/* Research Information Section */}
            <div className="px-4 sm:px-6 py-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {" "}
                    {/* Title */}
                    <div className="md:col-span-2">
                        <label
                            htmlFor="title"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={data.title}
                            onChange={handleFormChange}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                            required
                        />
                    </div>
                    {/* Principal Investigator */}
                    <div>
                        <label
                            htmlFor="pi"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Principal Investigator (PI){" "}
                            <span className="text-red-500">*</span>
                        </label>
                        <EditableSelect
                            id="pi"
                            name="principalInvestigator"
                            value={data.principalInvestigator}
                            onChange={handleFormChange}
                            className="w-full appearance-none rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                            required
                            options={data.authorsList}
                        ></EditableSelect>
                    </div>
                    {/* PI Department */}
                    <div>
                        <label
                            htmlFor="piDep"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            PI Department{" "}
                            <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <select
                                id="piDep"
                                name="piDepartment"
                                value={data.piDepartment}
                                onChange={handleFormChange}
                                className="w-full appearance-none rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                                required
                            >
                                <option value="">Please Select</option>
                                {departments.map((department) => (
                                    <option
                                        key={department.Id}
                                        value={department.Name}
                                    >
                                        {department.Name}
                                    </option>
                                ))}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                                <svg
                                    className="h-5 w-5"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                    {/* Year */}
                    <div>
                        <label
                            htmlFor="year"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Year <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="year"
                            name="year"
                            value={data.year}
                            onChange={handleFormChange}
                            placeholder="YYYY"
                            maxLength={4}
                            pattern="\d{4}"
                            title="Please enter a valid year (YYYY)"
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                            required
                        />
                    </div>
                    {/* Journal */}
                    <div>
                        <label
                            htmlFor="journal"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Journal <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="journal"
                            name="journal"
                            value={data.journal}
                            onChange={handleFormChange}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                            required
                        />
                    </div>
                    {/* Data Source */}
                    <div>
                        <label
                            htmlFor="dataSource"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Data Source
                        </label>
                        <input
                            type="text"
                            id="dataSource"
                            name="dataSource"
                            value={data.dataSource}
                            onChange={handleFormChange}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                        />
                    </div>
                    {/* Sample Size */}
                    <div>
                        <label
                            htmlFor="sampleSize"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Sample Size
                        </label>
                        <input
                            type="text"
                            id="sampleSize"
                            name="sampleSize"
                            value={data.sampleSize}
                            onChange={handleFormChange}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                        />
                    </div>
                    {/* Population */}
                    <div>
                        <label
                            htmlFor="population"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Population
                        </label>
                        <input
                            type="text"
                            id="population"
                            name="population"
                            value={data.population}
                            onChange={handleFormChange}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                        />
                    </div>
                    {/* Index */}
                    <div>
                        <label
                            htmlFor="index"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Index
                        </label>
                        <input
                            type="text"
                            id="index"
                            name="index"
                            value={data.index}
                            onChange={handleFormChange}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                        />
                    </div>
                    {/* PI Remarks */}
                    <div>
                        <label
                            htmlFor="piRemarks"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            PI Remarks
                        </label>
                        <input
                            type="text"
                            id="piRemarks"
                            name="piRemarks"
                            value={data.piRemarks}
                            onChange={handleFormChange}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                        />
                    </div>
                    {/* DOI */}
                    <div>
                        <label
                            htmlFor="doi"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            DOI
                        </label>
                        <input
                            type="text"
                            id="doi"
                            name="doi"
                            value={data.doi}
                            onChange={handleFormChange}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                        />
                    </div>
                    {/* Feasibility of Sharing */}
                    <div>
                        <label
                            htmlFor="remark"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Feasibility of Sharing
                        </label>
                        <input
                            type="text"
                            id="remark"
                            name="remark"
                            value={data.remark}
                            onChange={handleFormChange}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                        />
                    </div>
                    {/* Abstract */}
                    <div className="md:col-span-2">
                        <label
                            htmlFor="abstract"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Abstract
                        </label>
                        <textarea
                            id="abstract"
                            name="abstract"
                            value={data.abstract}
                            onChange={handleFormChange}
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                            rows={5}
                            style={{ whiteSpace: "pre-wrap" }}
                        />
                    </div>
                </div>
            </div>

            {/* Authors Section */}
            <div className="px-6 py-5 border-t border-gray-200">
                <h2 className="text-lg font-medium text-gray-800">Authors</h2>
                <p className="mt-1 text-sm text-gray-500">
                    Add authors to the research data
                </p>
                <div className="mt-4">
                    <div className="">
                        <label
                            htmlFor="authorName"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Author Name
                        </label>
                        {/* Updated flex layout for responsiveness */}
                        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
                            <input
                                type="text"
                                id="authorName"
                                name="authorName"
                                value={data.authorName}
                                onChange={handleFormChange}
                                className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
                            />

                            <Button
                                onClick={addAuthor}
                                className="w-full md:w-auto shrink-0"
                            >
                                Add Author
                            </Button>
                        </div>
                    </div>
                </div>
                <div className="mt-4">
                    {data.authorsList.length > 0 ? (
                        <ul className="space-y-2 md:space-y-4">
                            {data.authorsList.map((author, index) => (
                                <li
                                    key={index}
                                    className="flex items-center justify-between rounded-md px-4 py-3"
                                >
                                    <div>
                                        <p className="text-gray-800 font-medium">
                                            {author}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeAuthor(index)}
                                        className="inline-flex items-center justify-center px-3 py-1.5 text-red-600 rounded-md font-medium transition-colors"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            x="0px"
                                            y="0px"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            className="w-4 h-4 md:w-6 md:h-6"
                                        >
                                            <path d="M 10.806641 2 C 10.289641 2 9.7956875 2.2043125 9.4296875 2.5703125 L 9 3 L 4 3 A 1.0001 1.0001 0 1 0 4 5 L 20 5 A 1.0001 1.0001 0 1 0 20 3 L 15 3 L 14.570312 2.5703125 C 14.205312 2.2043125 13.710359 2 13.193359 2 L 10.806641 2 z M 4.3652344 7 L 5.8925781 20.263672 C 6.0245781 21.253672 6.877 22 7.875 22 L 16.123047 22 C 17.121047 22 17.974422 21.254859 18.107422 20.255859 L 19.634766 7 L 4.3652344 7 z"></path>
                                        </svg>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-500">No authors added yet.</p>
                    )}
                </div>
            </div>

            {/* Submit Button */}
            <div className="px-4 sm:px-6 py-5 border-t border-gray-200">
                <div className="flex justify-center">
                    <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center px-12 py-3 bg-teal-600 hover:bg-teal-700 rounded-md text-white font-medium shadow-sm transition-colors"
                    >
                        Save
                    </button>
                </div>
            </div>
        </form>
    );
};

export default FormSection;
