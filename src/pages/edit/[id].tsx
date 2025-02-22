import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import EditSource from "@/components/EditSource";
import Banner from "@/components/Banner";

const Edit = () => {
  const router = useRouter();
  const [colId, setColId] = useState<string | null>(null);
  useEffect(() => {
    if (router.isReady) {
      const { id } = router.query;
      if (typeof id === "string") {
        setColId(id);
      } else if (Array.isArray(id)) {
        console.error("ID is an array:", id);
      }
    }
  }, [router.isReady, router.query]);
  return (
    <div className="container mx-auto bg-teal-700 p-6 text-gray-700">
      <div className="flex-1 bg-teal-700">
        <Banner image={`${router.basePath}/assets/images/banner1.png`} />
        {colId !== null ? <EditSource id={colId} /> : <p>Loading...</p>}
      </div>
    </div>
  );
};

export default Edit;
