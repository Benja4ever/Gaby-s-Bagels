const PortadaMain = () => {
    return (

        <div className="px-4 py-15 sm:px-6 lg:px-5">
            <div className="relative w-full h-120 md:h-[calc(100vh-106px)] bg-gray-100 dark:bg-neutral-800 overflow-hidden">
                {/*Imagen de Portada*/}
                <div className="h-full w-100% flex flex-col bg-[url('/img_webp/neoDigi_bg_home.webp')] bg-cover bg-center bg-no-repeat">
                    <div className="flex flex-col items-center justify-center h-full px-4 text-center bg-black/30"> {/*Overlay semi-transparente*/}
                        <span className="font-poppins block max-w-2xl mb-6 text-2xl font-medium text-white md:text-4xl">
                            "Transformamos tu Visión en Resultados Digitales"
                        </span>
                        <span className="font-inter block mb-2 text-lg text-white md:text-xl">"Desarrollamos desde landing pages impactantes hasta e-commerce inteligentes con análisis de ventas en tiempo real. Todo, 100% personalizado para tu marca."</span>
                        <a className="font-inter inline-flex items-center px-4 py-2 text-sm font-medium text-black transition-colors bg-white border border-transparent gap-x-2 rounded-xl hover:bg-blue-600" href="#">
                            Contácta con nosotros!
                        </a>
                    </div>
                </div>
                {/*Final de la imagen de Portada*/}
            </div>
        </div>
    )
}

export default PortadaMain;