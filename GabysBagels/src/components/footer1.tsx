const MainFooter = () => {
  return (
    <footer className="w-full bg-gray-900 text-white py-10">
      <div className="font-h3 max-w-6xl mx-auto px-6 flex flex-col items-center md:flex-row md:items-start md:justify-between space-y-12 md:space-y-0">

        {/* Legal */}
        <div className="flex flex-col text-center md:text-left space-y-2 w-full md:w-auto">
          <h4 className="text-lg font-semibold">Legal:</h4>
          {[
            'Política de Privacidad',
            'Aviso Legal',
            'Términos del Servicio',
            'Política de Cookies',
            'Declaración de Accesibilidad',
            'Mapa del Sitio',
            "FAQ's",
            'Centro de Soporte',
          ].map((item, index) => (
            <a
              key={index}
              href="#"
              className="font-parra text-[#F9FAFB] hover:text-[#8580FF] transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Contacto */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2 w-full md:w-auto">
          <h4 className="text-lg font-semibold">Contacto:</h4>
          <p>
            E-mail:{' '}
            <a
              href="mailto:neodigitalcrea@neogitalcrea.com"
              className="text-[#C8C5FF] hover:text-[#8580FF] transition-colors"
            >
              neodigitalcrea@neogitalcrea.com
            </a>
          </p>
          <p>
            Teléfono:{' '}
            <a
              href="tel:+34975858585"
              className="text-[#C8C5FF] hover:text-[#8580FF] transition-colors"
            >
              +34 975 85 85 85
            </a>
          </p>
          <p>Horario: Lun-Vie | 9:00 - 18:00</p>
        </div>

        {/* Redes sociales */}
        <div className="flex flex-col items-center space-y-6 text-center w-full md:w-auto">
          <div>
            <h4 className="text-lg font-semibold mb-2">Síguenos:</h4>
            <div className="flex justify-center gap-6">
              {[
                { name: 'TikTok', src: '/imgFooter/tiktok_footer.webp' },
                { name: 'Instagram', src: '/imgFooter/instagram_footer.webp' },
                { name: 'LinkedIn', src: '/imgFooter/youtube_footer.webp' },
              ].map((icon, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center hover:scale-105 transition-transform cursor-pointer"
                >
                  <img src={icon.src} alt={icon.name} className="w-6 h-6 mb-1" />
                  <span className="text-[#F9FAFB] hover:text-[#DEDCFF] transition-colors">
                    {icon.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button className="font-boton font-semibold px-6 py-2 bg-[#433BFF] hover:bg-[#C8C5FF] text-white hover:text-black rounded-lg transition-colors duration-300 cursor-pointer">
            Comienza tu Proyecto
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-[#F9FAFB] text-sm">
        © 2024 | <span className="font-bold">NeoDigitalCrea</span> Todos los derechos reservados. | ES | EN
      </div>
    </footer>
  );
};

export default MainFooter;