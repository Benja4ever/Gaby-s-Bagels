import Navtab from "../Layout/Nav/NavTab";
import Footer from "../Layout/Footer/Footer";

const LayoutWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navtab />
      {children}
      <Footer />
    </>
  );
};

export default LayoutWrapper;
