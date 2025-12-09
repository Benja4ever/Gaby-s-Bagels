
import LayoutWrapper from "../../componentes/Layout/layoutWrapper";
import NuestraEsencia1 from "../Home/Section/NuestraEsencia1"
import Encuentranos from "./Section/Encuentranos";
import LaExperiencia1 from "./Section/LaExperiencia1";
import LaExperiencia2 from "./Section/LaExperiencia2";
import LlevaloAcasa from "./Section/LlevaloAcasa";
import NuestraEsencia2 from "./Section/NuestraEsencia2";
import HeaderHome from "./Section/HeaderHome"



const Home = () => {
  return (
    <LayoutWrapper>
      <div className="w-full overflow-x-hidden text-inherit-50 bg-neutral-1">
        <div>
          <HeaderHome/>
        </div>
        <div>
          <NuestraEsencia1/>
        </div>
        <div>
          <NuestraEsencia2/>
        </div>
        <div>
          <LaExperiencia1/>
        </div>
        <div>
          <LaExperiencia2/>
        </div>
        <div>
          <Encuentranos/>
        </div>
        <div>
          <LlevaloAcasa/>
        </div>
        
      </div>
    </LayoutWrapper>
  );
};

export default Home;
