import { Section } from "./layout/Section";
import { VerticalFeatureRow } from "./feature/VerticalFeatureRow";
import { Router, useRouter } from "next/router";

const VerticalFeatures = () => {
  const router = useRouter();

  return (
    <div className="flex-1 bg-teal-700">
      <Section yPadding="py-1">
        <VerticalFeatureRow
          title="Research Data Collaboration Web Catalogue"
          images={[
            {
              src: `${router.basePath}/assets/images/landing2.png`,
              alt: "image 1",
            },
            {
              src: `${router.basePath}/assets/images/landing3.png`,
              alt: "image 2",
            },
          ]}
        />
      </Section>
    </div>
  );
};

export { VerticalFeatures };
