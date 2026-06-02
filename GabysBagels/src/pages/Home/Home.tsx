
import LayoutWrapper from "../../componentes/Layout/layoutWrapper";
import NuestraEsencia1 from "../Home/Section/NuestraEsencia1"
import Encuentranos from "./Section/Encuentranos";
import HeaderHome from "./Section/HeaderHome"
import Carta1 from "./Section/Carta1";
import BannerCookies from "../../coockies/BannerCookies";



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
          <Carta1/>
        </div>

        <div>
          <Encuentranos/>
        </div>

        <BannerCookies />
      </div>
    </LayoutWrapper>
  );
};

export default Home;
