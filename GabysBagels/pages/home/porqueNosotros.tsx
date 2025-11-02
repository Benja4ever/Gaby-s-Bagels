// src/componentes/pages/Home/porqueNosotros.tsx

import { Flame, ShieldCheck, Network } from 'lucide-react';

const PorqueNosotros = () => {
  return (
    <section className="w-full min-h-[500px] flex items-center justify-center bg-[#010104] py-12">
      <div className="w-[80%] space-y-12 text-center">
        {/* Título */}
        <div className="space-y-4">
          <h2 className="font-h1h2 text-4xl md:text-5xl font-bold text-[#DEDCFF] transition-all duration-300 hover:text-[#433BFF] hover:drop-shadow-[0_0_10px_#433BFF]">
            ¿Qué Nos Hace Diferentes?
          </h2>
          <p className="font-parra text-white text-lg">
            "No somos una agencia más. Somos tu socio en crecimiento digital con un método probado:"
          </p>
        </div>

        {/* Iconos + Textos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <Flame className="w-16 h-16 text-[#433BFF] hover:scale-110 hover:drop-shadow-[0_0_10px_#433BFF] transition-transform duration-300" />
            <h3 className="font-h3 font-bold text-[#DEDCFF]">Diseño Desde Cero, Como Tu Negocio lo Merece</h3>
            <p className="font-parra text-white max-w-xs">
              "Cada píxel se construye en base a tu brief, sin atajos. Porque tu marca es única, tu web también debe serlo."
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <ShieldCheck className="w-16 h-16 text-[#433BFF] hover:scale-110 hover:drop-shadow-[0_0_10px_#433BFF] transition-transform duration-300" />
            <h3 className="font-h3 font-bold text-[#DEDCFF]">Guardianes de Tu Éxito en Tiempo Real</h3>
            <p className="font-parra text-white max-w-xs">
              "¿Problemas a las 3 AM? Nuestro equipo reacciona antes de que notes la falla. Tu tranquilidad es parte de nuestro servicio."
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <Network className="w-16 h-16 text-[#433BFF] hover:scale-110 hover:drop-shadow-[0_0_10px_#433BFF] transition-transform duration-300" />
            <h3 className="font-h3 font-bold text-[#DEDCFF]">Decisiones Inteligentes, Resultados Explosivos</h3>
            <p className="font-parra text-white max-w-xs">
              "Analizamos cada click, scroll y conversión para optimizar tu web en tiempo real. No adivinamos: medimos y mejoramos."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PorqueNosotros;