import { Helmet } from "react-helmet-async";
import LayoutWrapper from "../../src/components/layoutWrapper";
import HeadContacto from "./headContacto";
import Agradecimiento from "./agradecimiento";
import FormularioContacto from "./formContacto";

const Contacto = () => {
    return (
        <LayoutWrapper>
            {/* Encabezado */}
            <Helmet>
                <title>NeoDigitalCrea | Contacto</title>
                <meta
                    name="description"
                    content="Contacto Digitales que Transforman tu Marca. Desde el desarrollo web hasta la optimización continua, encuentra la solución ideal para tu proyecto."
                />
                <meta
                    name="keywords"
                    content="digital, proyecto, Contacto, solución"
                />
            </Helmet>

            {/* Sección principal */}
            {/*Header2 (Figma)*/}
            <div>
                <HeadContacto/>
            </div>
            {/*Mensaje Importante*/}
            <div>
                <Agradecimiento/>
            </div>

            <div>
                <FormularioContacto/>
            </div>
            
        </LayoutWrapper>
    )
}
export default Contacto;