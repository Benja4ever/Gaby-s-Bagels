import { Helmet } from "react-helmet-async";
import LayoutWrapper from "../../src/components/layoutWrapper";

import CategoriasPrincipales from "./categoriasPrincipales";
import HeadServicios from "./headServicios";
import DetalleServicio from "./detalleServicio";
import PotenciaServicio from "./potenciaServicio";
import PotenciaServicio2 from "./potenciaServicio2";
import ComparativaPlanes from "./comparativaPlanes";
import FaqTecnica from "./faqTecnica";

const Servicios = () => {

  return (
    <LayoutWrapper>
      {/*Encabezado*/}
      <Helmet>
        <title>NeoDigitalCrea | Servicios</title>
        <meta
          name="description"
          content="Servicios Digitales que Transforman tu Marca. Desde el desarrollo web hasta la optimización continua, encuentra la solución ideal para tu proyecto."
        />
        <meta
          name="keywords"
          content="digital, proyecto, servicios, solución"
        />
      </Helmet>
      {/*Sección principal*/}
      <HeadServicios />

      {/*Sección Categorías principales (Figma)*/}
      <section id="categorias" className="scroll-mt-24">
        <CategoriasPrincipales />
      </section>

      {/*Detalle Servicio (Figma)*/}
      <section id="detalle" className="scroll-mt-24">
        <DetalleServicio />
      </section>

      {/*Agregados de Servicio*/}
      <section id="potencial1" className="scroll-mt-24">
        <PotenciaServicio />
      </section>
      <section id="potencial2" className="scroll-mt-24">
        <PotenciaServicio2 />
      </section>

      {/*Tipos de planes (Figma)*/}
      <section id="planes" className="scroll-mt-24">
        <ComparativaPlanes />
      </section>

      {/*Preguntas frecuentes*/}
      <section id="faq" className="scroll-mt-24">
        <FaqTecnica />
      </section>
    </LayoutWrapper>
  );
};

export default Servicios;
