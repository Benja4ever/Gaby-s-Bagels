import { Helmet } from "react-helmet-async";
import LayoutWrapper from "../../src/components/layoutWrapper";
import HeadProyectos from "../proyect/headProyectos";
import FiltrosVisuales from "../proyect/filtrosVisuales";
import GridProyectos from "../proyect/gridProyectos";
import CtaContextual from "../proyect/ctaContextual";
import CasosExitoProyecto from "../proyect/caosExitoProyect";


const Proyectos = () => {
    return (
        <LayoutWrapper>
            {/* Encabezado */}
            <Helmet>
                <title>NeoDigitalCrea | Proyectos</title>
                <meta
                    name="description"
                    content="Proyectos Digitales que Transforman tu Marca. Desde el desarrollo web hasta la optimización continua, encuentra la solución ideal para tu proyecto."
                />
                <meta
                    name="keywords"
                    content="digital, proyecto, Proyectos, solución"
                />
            </Helmet>

            {/*Sección principal*/}
            <div>
                <HeadProyectos/>
            </div>
            <div>
                <FiltrosVisuales/>
            </div>
            <div>
                <GridProyectos/>
            </div>
            
            <div>
                <CtaContextual/>
            </div>
            <div>
                <CasosExitoProyecto/>
            </div>
        </LayoutWrapper>
    )
}
export default Proyectos;