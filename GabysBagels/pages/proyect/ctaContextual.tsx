const CtaContextual = () => {
  return (
   <>
   {/* Sección CTA */}
      <div className="font-h1h2 w-full bg-[#D8E0EE] py-12 px-4 text-center">
        <h2
          className="text-2xl md:text-3xl font-semibold text-gray-600 mb-2"
          style={{ color: '#F9FAFB', WebkitTextStroke: '1px #6B7280' }}
        >
          ¿Quieres Resultados Similares?
        </h2>
        <p
          className="text-3xl md:text-4xl font-bold text-blue-600 mb-6"
          style={{ color: '#433BFF', WebkitTextStroke: '1px #6B7280' }}
        >
          "Cuéntanos tu reto y juntos lo convertiremos en éxito."
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <button className="px-6 py-2 bg-[#0F172A] rounded text-white hover:bg-[#8580FF]">¿Conversamos sobre tu idea?</button>
          <button className="px-6 py-2 bg-[#DEDCFF] rounded text-black border border-[#6B7280] hover:bg-[#8580FF] hover:text-white">
            Empieza tu Proyecto Hoy
          </button>
        </div>
      </div>
   </>
  );
};

export default CtaContextual;
