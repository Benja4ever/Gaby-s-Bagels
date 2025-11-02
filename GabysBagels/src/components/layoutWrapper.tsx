import { useUser } from "../context/UserContext";
import Navtab from "./navtab";
import NavtabAdmin from "./navtabAdmin";
import Footer from "./footer1";

const LayoutWrapper = ({ children }: { children: React.ReactNode }) => {
  const { user } = useUser();

  return (
    <>
      <Navtab />
      {user?.role === 'admin' && <NavtabAdmin />}
      {children}
      <Footer />
    </>
  );
};

export default LayoutWrapper;
