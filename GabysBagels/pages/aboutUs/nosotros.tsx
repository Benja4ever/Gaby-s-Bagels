import { Helmet } from "react-helmet-async";
import LayoutWrapper from "../../src/components/layoutWrapper";
import HeadNosotros from "../aboutUs/headNosotros";
import StorytellingVisual from "../aboutUs/storytellinVisual";
import Visual2 from "../aboutUs/visual2";
import Visual3 from "../aboutUs/visual3";
import EquipoRostro from "../aboutUs/equipoRostro";
import Brian from "../aboutUs/brian";
import Mateo from "../aboutUs/Mateo";
import FilosofiaAccion from "../aboutUs/filosofiaAccion";
import ClientesConfian from "../aboutUs/clientesConfian";


const Nosotros = () => {
    return (
        <LayoutWrapper>
            {/*Encabezado*/}
            <Helmet>
                <title>NeoDigitalCrea | Nosotros</title>
                <meta
                    name="description"
                    content="Nosotros Digitales que Transforman tu Marca. Desde el desarrollo web hasta la optimización continua, encuentra la solución ideal para tu proyecto."
                />
                <meta
                    name="keywords"
                    content="digital, proyecto, Nosotros, solución"
                />
            </Helmet>

            {/*Sección principal*/}
            {/*Header2 (Figma)*/}
            <div>
                <HeadNosotros/>

        
            </div>
            {/*Storetelling*/}
            <div>
                <StorytellingVisual/>
            </div>
            <div>
                <Visual2/>
            </div>
            <div>
                <Visual3/>
            </div>
            {/*Fin de Storetelling*/}

            {/*El Equipo*/}
            <div>
                <EquipoRostro/>
            </div>
            <div>
                <Brian/>
            </div>
            <div>
                <Mateo/>
            </div>
            {/*Fin de El Equipo*/}

            {/*Filosofía*/}
            <div>
                <FilosofiaAccion/>
            </div>
            {/*Fin de Filosofía*/}





            {/*Clientes*/}
            <div>
                <ClientesConfian/>
            </div>
            {/*Fin de Clientes*/}
        </LayoutWrapper>
    )
}
export default Nosotros;