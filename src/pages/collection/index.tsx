import CollectionTbl from "@/components/collection/CollectionTbl";
import WithAuth from "@/components/hoc/WithAuth";
import { Role } from "../api/auth/[...nextauth]";

const LibCollection = () => <CollectionTbl />;

export default WithAuth(LibCollection, [Role.LibraryAdmin, Role.SystemAdmin]);
