import { FaLightbulb, FaCode, FaHandshake, FaChartBar } from "react-icons/fa";

const visualItems = [
  {
    icon: <FaLightbulb size={60} />,
    title: "Creatividad",
    text: "Diseñamos experiencias únicas que reflejan la identidad de cada cliente.",
  },
  {
    icon: <FaCode size={60} />,
    title: "Desarrollo Ágil",
    text: "Implementamos soluciones eficientes y escalables en cada proyecto.",
  },
  {
    icon: <FaHandshake size={60} />,
    title: "Colaboración Constante",
    text: "Nos involucramos en el proceso desde el inicio hasta el lanzamiento.",
  },
  {
    icon: <FaChartBar size={60} />,
    title: "Resultados Medibles",
    text: "Cada proyecto está orientado a generar impacto y crecimiento.",
  },
];

const Visual2 = () => {
  return (
    <section className="w-full h-[400px] bg-[#D8E0EE] flex items-center justify-center">
      <div className="w-[80%] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
        {visualItems.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-3 px-4">
            <div className="text-[#0600C2] transform transition-transform duration-300 hover:scale-110">
              {item.icon}
            </div>
            <h3 className="text-[#433BFF] font-semibold text-lg transition duration-300 hover:drop-shadow-md">
              {item.title}
            </h3>
            <p className="text-[#0F172A] text-sm md:text-base leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Visual2;