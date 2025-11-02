import { Helmet } from "react-helmet-async";

const FilosofiaAccion = () => {
    return (
        <>
        {/*Filosofía*/}
            <div className="w-full bg-black text-white py-12 px-4 text-center">
                {/*Títulos*/}
                <h2 className="font-h1h2 text-3xl font-bold text-blue-400"
                    style={{
                        color: '#433BFF',
                        WebkitTextStroke: '0.5px #DEDCFF',
                        display: 'inline-block',
                        padding: '0.5rem'
                    }}>"Así Hacemos la Diferencia"</h2>
                <p className="font-h3 text-lg text-[#F9FAFB] mb-8">Nuestra filosofía de trabajo combina creatividad, colaboración y tecnología para alcanzar resultados excepcionales</p>

                {/*Sección de tarjetas*/}
                <div className="flex flex-col md:flex-row justify-center gap-8">
                    {/*Tarjeta 1: Inspiración Estratégica*/}
                    <div className="bg-[#DEDCFF] text-black p-6 rounded-xl shadow-lg max-w-xs">
                        <h3 className="font-h3 text-xl font-semibold text-blue-600 mb-2"
                            style={{
                                color: '#433BFF',
                                WebkitTextStroke: '0.5px #6B7280',
                                display: 'inline-block',
                                padding: '0.5rem'
                            }}>Inspiración Estratégica</h3>
                        <img src="/imgNosotros/inspiration_nosotros.webp" alt="Inspiración" className="w-full h-40 object-cover rounded-lg mb-4" />
                        <p className="font-parra text-[#0F172A]">Todo comienza con una idea: definimos los objetivos junto al cliente, comprendemos su visión y trazamos una estrategia clara.</p>
                    </div>

                    {/*Tarjeta 2: Diseño y Prototipado*/}
                    <div className="bg-[#DEDCFF] text-black p-6 rounded-xl shadow-lg max-w-xs">
                        <h3 className="font-h3 text-xl font-semibold text-blue-600 mb-2"
                            style={{
                                color: '#433BFF',
                                WebkitTextStroke: '0.5px #6B7280',
                                display: 'inline-block',
                                padding: '0.5rem'
                            }}>Diseño y Prototipado</h3>
                        <img src="/imgNosotros/design_nosotros.webp" alt="Diseño" className="w-full h-40 object-cover rounded-lg mb-4" />
                        <p className="font-parra text-[#0F172A]">Convertimos conceptos en interfaces atractivas y funcionales, priorizando la experiencia del usuario.</p>
                    </div>

                    {/*Tarjeta 3: Desarrollo y Optimización*/}
                    <div className="bg-[#DEDCFF] text-black p-6 rounded-xl shadow-lg max-w-xs">
                        <h3 className="font-h3 text-xl font-semibold text-blue-600 mb-2"
                            style={{
                                color: '#433BFF',
                                WebkitTextStroke: '0.5px #6B7280',
                                display: 'inline-block',
                                padding: '0.5rem'
                            }}>Desarrollo y Optimización</h3>
                        <img src="/imgNosotros/desarrollo_nosotros.webp" alt="Desarrollo" className="w-full h-40 object-cover rounded-lg mb-4" />
                        <p className="font-parra text-[#0F172A]">Implementamos soluciones con tecnologías modernas, asegurando un rendimiento óptimo y adaptabilidad.</p>
                    </div>
                </div>
                {/*Call to Action*/}
                <div className="mt-6">
                    <a href="#" className="font-parra text-lg hover:underline"
                        style={{
                            color: '#DEDCFF',
                            WebkitTextStroke: '0.4px #433BFF',
                            display: 'inline-block',
                            padding: '0.5rem'
                        }}>Ven a ver como trabajamos... →</a>
                </div>
            </div>{/*Fin de Filosofía*/}
        </>
    )
}
export default FilosofiaAccion;
