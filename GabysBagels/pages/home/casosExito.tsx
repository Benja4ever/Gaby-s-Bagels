const testimonios = [
  {
    nombre: "Aitor F. Arrieta",
    cargo: "Hostelero - La Potxola",
    imagen: "/imgProyectos/aitor.webp", // asegurarte que la imagen esté en /public/img/clientes/
    comentario: "Un sistema muy intuitivo que funciona solo. Las reservas pasaron a ser automatizadas.",
  },
  {
    nombre: "Alba Pastrana",
    cargo: "Repostera de autor",
    imagen: "/imgProyectos/albap.jpg",
    comentario: "Diseño web personalizado y soporte increíble. ¡Mi tienda ha crecido muchísimo!",
  },
  {
    nombre: "Yasmin Arias",
    cargo: "Odontóloga",
    imagen: "/imgProyectos/Yasmin.png",
    comentario: "Implementamos funcionalidades clave con una comunicación fluida. ¡Muy recomendados!",
  },
];

const CasosExito = () => {
  return (
    <section className="w-full min-h-[500px] bg-[#010104] flex items-center justify-center px-4 py-16">
      <div className="w-[80%] flex flex-col gap-12">
        {/* Título */}
        <div className="text-center space-y-4">
          <h2
            className="font-h1h2 text-3xl md:text-4xl font-bold text-white transition duration-300 hover:text-[#433BFF] hover:drop-shadow-[0_0_10px_#433BFF] hover:scale-[1.01]"
            style={{
              textShadow: '0 0 6px #433BFF',
              letterSpacing: '1px'
            }}
          >
            "No lo decimos nosotros,"
            <br />
            <span className="font-h3 text-[#433BFF]">Lo dicen nuestros resultados".</span>
          </h2>
          <p className="font-parra text-gray-400 text-lg">
            "Cada proyecto es una historia de crecimiento. Estos son algunos hitos que nos enorgullecen:"
          </p>
        </div>

        {/* Tarjetas de testimonios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonios.map((testimonio, index) => (
            <div
              key={index}
              className="bg-[#0B1320] rounded-xl p-6 text-white shadow-xl hover:shadow-[0_0_20px_#433BFF] transition-transform hover:scale-[1.02]"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-gray-400 overflow-hidden">
                  <img
                    src={testimonio.imagen}
                    alt={testimonio.nombre}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="font-h3">
                  <h4 className="font-semibold">{testimonio.nombre}</h4>
                  <p className="text-gray-400 text-sm">{testimonio.cargo}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-[#433BFF] text-xl">★</span>
                ))}
              </div>
              <p className="font-parra text-base text-gray-200">
                {testimonio.comentario}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CasosExito;
