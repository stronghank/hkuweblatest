import ContactDetail from "@/components/contact/ContactDetail";
import WithAuth from "@/components/hoc/WithAuth";

const Contactus = () => <ContactDetail />;
export default WithAuth(Contactus);
