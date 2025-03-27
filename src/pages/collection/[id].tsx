import { useEffect, useState } from "react";
import ErrorPage from "../error";
import { useRouter } from "next/router";
import Button from "@/components/shared/Button";
import { capitalizeTitle } from "@/utils/utils";

// Define the data structure type
interface ResearchData {
    Id: number;
    Index: number;
    Journal: string;
    Title: string;
    Year: number;
    Abstract: string;
    PrincipalInvestigator: string;
    PIDepartment: string;
    PIRemarks: string;
    DataSource: string;
    Population: string;
    SampleSize: string;
    Remark: string;
    DOI: string;
    Authors: string;
    Status: string;
}

interface DetailedPageProps {
    id: number; // Expecting a number
}

const DetailedPage: React.FC<DetailedPageProps> = () => {
    const [data, setData] = useState<ResearchData | null>(null);
    const router = useRouter();
    const id = Number(router.query.id);

    useEffect(() => {
        if (id) {
            const fetchData = async () => {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_SUB_PATH}/api/collection/${id}`
                );
                if (response.ok) {
                    let result = await response.json();
                    setData(result[0]);
                } else {
                    console.error("Failed to fetch data");
                }
            };

            fetchData();
        }
    }, [id]);

    return data ? (
        <div className="px-4 md:px-32 py-8 md:py-32 mx-auto border border-gray-300 bg-white text-gray-700 shadow-md rounded-md">
            <div className="mb-8 border-b pb-2">
                <h1 className="text-3xl font-bold">
                    {capitalizeTitle(data.Title)}
                </h1>
            </div>

            <div className="mb-4 text-gray-700 flex flex-col gap-2">
                {data.PrincipalInvestigator && (
                    <p>
                        <strong>Principal Investigator (PI):</strong>{" "}
                        {data.PrincipalInvestigator}
                    </p>
                )}
                {data.PIDepartment && (
                    <p>
                        <strong>PI Department:</strong> {data.PIDepartment}
                    </p>
                )}
                {data.Journal && data.Year && (
                    <p>
                        <strong>Journal:</strong> {data.Journal}{" "}
                        <span className="text-gray-500">({data.Year})</span>
                    </p>
                )}

                {data.DataSource && (
                    <p>
                        <strong>Data Source:</strong> {data.DataSource}
                    </p>
                )}

                {data.SampleSize && (
                    <p>
                        <strong>Sample Size:</strong> {data.SampleSize}
                    </p>
                )}

                {data.Population && (
                    <p>
                        <strong>Population:</strong> {data.Population}
                    </p>
                )}

                {data.Authors && JSON.parse(data.Authors).length > 0 && (
                    <p>
                        <strong>Authors:</strong>{" "}
                        {JSON.parse(data.Authors).map(
                            (author: any, index: any) => (
                                <span key={index}>
                                    {author}
                                    {index < JSON.parse(data.Authors).length - 1
                                        ? ", "
                                        : ""}
                                </span>
                            )
                        )}
                    </p>
                )}

                {data.PIRemarks && (
                    <p className="text-gray-700">
                        <strong>PIRemarks:</strong> {data.PIRemarks}
                    </p>
                )}
                {data.Remark && (
                    <p className="text-gray-700">
                        <strong>Feasibility of sharing:</strong> {data.Remark}
                    </p>
                )}
            </div>

            <h2 className="mb-2 mt-6 text-xl font-semibold">Abstract</h2>
            <div className="prose">
                <p className="mb-4">{data.Abstract}</p>
            </div>

            {data.Authors && (
                <div className="mt-6">
                    <span className="font-semibold">DOI:</span>
                    <a
                        href={`https://doi.org/${data.DOI}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1 text-blue-600 hover:underline"
                    >
                        {data.DOI}
                    </a>
                </div>
            )}
            <div className="mt-12 flex justify-center">
                <Button
                    variant="primary"
                    onClick={() => {
                        const returnPath =
                            (router.query.returnTo as string) || "/collection";
                        router.push(returnPath);
                    }}
                >
                    Back to Library Collection
                </Button>
            </div>
        </div>
    ) : (
        <ErrorPage statusCode={404} />
    );
};

export default DetailedPage;
