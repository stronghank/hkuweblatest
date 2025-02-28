import AddSource from "@/components/source/AddSource";
import WithAuth from "@/components/hoc/WithAuth";
import { Role } from "../api/auth/[...nextauth]";

const SourceMgt = () => <AddSource />;

export default WithAuth(SourceMgt, [Role.LibraryAdmin, Role.SystemAdmin]);
