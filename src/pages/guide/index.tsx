import GuideTabs from "@/components/guide/GuideTabs";
import WithAuth from "@/components/hoc/WithAuth";

const UsefulGuide = () => <GuideTabs />;

export default WithAuth(UsefulGuide);
