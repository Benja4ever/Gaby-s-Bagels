import { Helmet } from "react-helmet-async";
import MasterAdmin from "../panel/admin/MasterAdmin";
import LayoutWrapper from "../src/components/layoutWrapper";

const Blog = () => {
  return (
    <LayoutWrapper>
      {/*Encabezado */}
      <Helmet>
        <title>NeoDigitalCrea | Servicios</title>
        <meta
          name="description"
          content="Servicios Digitales que Transforman tu Marca y mucho más. Desde el desarrollo web hasta la optimización continua, encuentra la solución ideal para tu proyecto."
        />
        <meta
          name="keywords"
          content="digital, proyecto, servicios, solución"
        />
      </Helmet>
      <main className="pb-30 pt-30">
        <MasterAdmin/>
      </main>
    </LayoutWrapper>
  );
};

export default Blog;