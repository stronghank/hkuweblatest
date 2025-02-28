import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import DetailedPage from "@/components/DetailedPage";
import Banner from "../../components/Banner";

const Detail = () => {
  // const router = useRouter();
  // const [numericId, setNumericId] = useState<number | null>(null); // State for numeric ID

  // useEffect(() => {
  //   if (router.isReady) {
  //     const { id } = router.query;

  //     if (typeof id === "string") {
  //       const convertedId = Number(id.trim());
  //       if (!Number.isNaN(convertedId)) {
  //         setNumericId(convertedId); // Set the state with the numeric ID
  //       } else {
  //         console.error("Invalid ID:", id);
  //       }
  //     } else if (Array.isArray(id)) {
  //       console.error("ID is an array:", id);
  //     }
  //   }
  // }, [router.isReady, router.query]);

  // return (
  //   <div className="container mx-auto bg-teal-700 p-6 text-gray-700">
  //     <div className="flex-1 bg-teal-700">
  //       <Banner />
  //       {numericId !== null ? (
  //         <DetailedPage id={numericId} />
  //       ) : (
  //         <p>Loading...</p>
  //       )}
  //     </div>
  //   </div>
  // );
  return (
    <h1>detail</h1>
  )
};

export default Detail;
