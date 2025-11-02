import { Helmet } from "react-helmet-async";
import LayoutWrapper from "../../src/components/layoutWrapper";

import HeaderMain from "../home/headerMain";
import ProcesoTrabajo from "../home/procesoTrabajo";
import ServiciosDestacados from "../home/serviciosDestacados";
import CasosExito from "../home/casosExito";
import PorqueNosotros from "../home/porqueNosotros";
import CtaFinal from "../home/ctaFinal";

const Home = () => {
  return (
    <LayoutWrapper>
      <Helmet>
        <title>NeoDigitalCrea | Inicio</title>
        <meta name="description" content="Transformamos tu Visión en Resultados Digitales..." />
      </Helmet>

      <div className="w-full overflow-x-hidden text-inherit-50 bg-[#010104]">
        <HeaderMain />
        <div>
          <ServiciosDestacados/>
        </div>
        <div>
          <ProcesoTrabajo />
        </div>
        <div>
          <CasosExito/>
        </div>
        <div>
          <PorqueNosotros/>
        </div>
        <div>
          <CtaFinal/>
        </div>
      </div>
    </LayoutWrapper>
  );
};

export default Home;
