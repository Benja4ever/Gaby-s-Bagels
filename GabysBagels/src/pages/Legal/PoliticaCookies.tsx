import { useEffect } from "react";
import LayoutWrapper from "../../componentes/Layout/layoutWrapper";

const cookieRows = [
  {
    tipo: "Técnicas",
    finalidad:
      "Permiten al usuario la navegación a través de la página web y la utilización de las diferentes opciones o servicios que en ella existan (Ej: Mantenimiento de la sesión de administrador del CMS).",
    consentimiento: "No (Son estrictamente necesarias).",
  },
  {
    tipo: "Analíticas",
    finalidad:
      "Permiten al responsable de las mismas el seguimiento y análisis del comportamiento de los usuarios de los sitios web a los que están vinculadas (Ej: Firebase Analytics).",
    consentimiento:
      "Sí (Se requiere el consentimiento explícito del usuario para activarlas).",
  },
];

const PoliticaCookies = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <LayoutWrapper>
      <article className="max-w-4xl mx-auto px-6 py-12 space-y-6">
        <header className="space-y-2">
          <h1 className="titulo2 font-bold text-primary-1">
            POLÍTICA DE COOKIES
          </h1>
          <p className="parrafo text-neutral-4 leading-relaxed">
            Última actualización: 01 - 06 - 2026
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            1. ¿Qué son las Cookies?
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            Una cookie es un fichero que se descarga en su dispositivo al
            acceder a determinadas páginas web. Las cookies permiten a una
            página web, entre otras cosas, almacenar y recuperar información
            sobre los hábitos de navegación de un usuario o de su equipo y,
            dependiendo de la información que contengan y de la forma en que
            utilice su equipo, pueden utilizarse para reconocer al usuario.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            2. Tipos de Cookies Utilizadas
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            El Sitio Web utiliza las siguientes cookies:
          </p>

          <div className="overflow-x-auto rounded-lg border border-neutral-2/60">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-neutral-2/40">
                  <th
                    scope="col"
                    className="parrafo font-semibold text-neutral-4 px-4 py-3 border-b border-neutral-2/60"
                  >
                    Tipo de Cookie
                  </th>
                  <th
                    scope="col"
                    className="parrafo font-semibold text-neutral-4 px-4 py-3 border-b border-neutral-2/60"
                  >
                    Finalidad
                  </th>
                  <th
                    scope="col"
                    className="parrafo font-semibold text-neutral-4 px-4 py-3 border-b border-neutral-2/60"
                  >
                    ¿Requiere Consentimiento?
                  </th>
                </tr>
              </thead>
              <tbody>
                {cookieRows.map((row, index) => (
                  <tr
                    key={row.tipo}
                    className={
                      index % 2 === 0 ? "bg-white" : "bg-neutral-2/20"
                    }
                  >
                    <td className="parrafo leading-relaxed text-neutral-4 px-4 py-4 border-b border-neutral-2/40 align-top font-medium">
                      {row.tipo}
                    </td>
                    <td className="parrafo leading-relaxed text-neutral-4 px-4 py-4 border-b border-neutral-2/40 align-top">
                      {row.finalidad}
                    </td>
                    <td className="parrafo leading-relaxed text-neutral-4 px-4 py-4 border-b border-neutral-2/40 align-top">
                      {row.consentimiento}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            3. Gestión y Desactivación de Cookies
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            Usted tiene la opción de permitir, bloquear o eliminar las cookies
            instaladas en su equipo mediante la configuración de las opciones
            del navegador instalado en su ordenador. Si no acepta las cookies,
            es posible que el Sitio Web no funcione correctamente.
          </p>
        </section>
      </article>
    </LayoutWrapper>
  );
};

export default PoliticaCookies;
