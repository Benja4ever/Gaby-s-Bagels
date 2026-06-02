import { useEffect } from "react";
import LayoutWrapper from "../../componentes/Layout/layoutWrapper";

const tratamientoRows = [
  {
    actividad: "Formulario de Contacto",
    finalidad: "Responder a las consultas, dudas o sugerencias del usuario.",
    baseLegal: "Consentimiento del interesado (art. 6.1.a RGPD).",
    plazo:
      "El tiempo necesario para responder a la consulta y un máximo de 6 meses después.",
  },
  {
    actividad: "Gestión de Pedidos/Reservas (Si aplica)",
    finalidad:
      "Gestionar, tramitar y entregar los pedidos de productos o reservas de mesa.",
    baseLegal: "Ejecución del contrato (art. 6.1.b RGPD).",
    plazo: "Durante la relación contractual y el tiempo legalmente exigido.",
  },
];

const PoliticaPrivacidad = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <LayoutWrapper>
      <article className="max-w-4xl mx-auto px-6 py-12 space-y-6">
        <header className="space-y-2">
          <h1 className="titulo2 font-bold text-primary-1">
            POLÍTICA DE PRIVACIDAD
          </h1>
          <p className="parrafo text-neutral-4 leading-relaxed">
            Última actualización: 01 - 06 - 2026
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            1. Responsable del tratamiento de sus datos
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            En cumplimiento del Reglamento (UE) 2016/679 del Parlamento Europeo
            y del Consejo (RGPD) y de la normativa española de protección de
            datos, se informa a los usuarios de que los datos personales que
            puedan facilitar a través de este Sitio Web serán tratados por:
          </p>
          <ul className="parrafo leading-relaxed text-neutral-4 list-disc list-inside space-y-1">
            <li>Identidad: BLISS BAGELS SL (GABY&apos;S BAGELS)</li>
            <li>CIF: B75642884</li>
            <li>Dirección: Calle Almagro 27, 4 izq, 28010 Madrid.</li>
            <li>Contacto: gabysbagels@gmail.com</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            2. Datos recopilados y fines del tratamiento
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            Los datos personales que se traten en este Sitio Web se limitan a la
            información que el usuario decida facilitar voluntariamente,
            principalmente a través de formularios de contacto, reservas o
            suscripciones (si se implementan).
          </p>

          <div className="overflow-x-auto rounded-lg border border-neutral-2/60">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="bg-neutral-2/40">
                  <th
                    scope="col"
                    className="parrafo font-semibold text-neutral-4 px-4 py-3 border-b border-neutral-2/60"
                  >
                    Actividad de Tratamiento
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
                    Base Legal (RGPD)
                  </th>
                  <th
                    scope="col"
                    className="parrafo font-semibold text-neutral-4 px-4 py-3 border-b border-neutral-2/60"
                  >
                    Plazo de Conservación
                  </th>
                </tr>
              </thead>
              <tbody>
                {tratamientoRows.map((row, index) => (
                  <tr
                    key={row.actividad}
                    className={
                      index % 2 === 0 ? "bg-white" : "bg-neutral-2/20"
                    }
                  >
                    <td className="parrafo leading-relaxed text-neutral-4 px-4 py-4 border-b border-neutral-2/40 align-top font-medium">
                      {row.actividad}
                    </td>
                    <td className="parrafo leading-relaxed text-neutral-4 px-4 py-4 border-b border-neutral-2/40 align-top">
                      {row.finalidad}
                    </td>
                    <td className="parrafo leading-relaxed text-neutral-4 px-4 py-4 border-b border-neutral-2/40 align-top">
                      {row.baseLegal}
                    </td>
                    <td className="parrafo leading-relaxed text-neutral-4 px-4 py-4 border-b border-neutral-2/40 align-top">
                      {row.plazo}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="parrafo leading-relaxed text-neutral-4">
            Dado que el Sitio Web funciona principalmente como página
            informativa, el tratamiento de datos personales es limitado y se
            realiza únicamente cuando el usuario decide facilitar su
            información.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            3. Destinatarios de los datos
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            Con carácter general, no se cederán datos personales a terceros,
            salvo obligación legal o cuando sea necesario para la prestación del
            servicio (por ejemplo, proveedores tecnológicos o servicios de
            hosting que permitan el funcionamiento del Sitio Web).
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            4. Derechos del usuario
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            Cualquier persona tiene derecho a obtener confirmación sobre si
            BLISS BAGELS SL está tratando datos personales que le conciernan.
            Los interesados podrán ejercer en cualquier momento sus derechos
            de: Acceso, Rectificación, Supresión, Oposición, Limitación del
            tratamiento y Portabilidad de los datos.
            <br />
            Para ejercer estos derechos, el usuario podrá enviar una solicitud
            por correo electrónico a gabysbagels@gmail.com o por correo postal
            a la dirección indicada anteriormente, indicando en el asunto
            &quot;Ejercicio de derechos RGPD&quot; y adjuntando copia de un
            documento que permita identificar al solicitante.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            5. Autoridad de control
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            Si el usuario considera que el tratamiento de sus datos personales
            no se ajusta a la normativa vigente, tiene derecho a presentar una
            reclamación ante la Agencia Española de Protección de Datos (AEPD):{" "}
            <a
              href="https://www.aepd.es"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-primary-1 hover:opacity-80 transition-opacity"
            >
              https://www.aepd.es
            </a>
          </p>
        </section>
      </article>
    </LayoutWrapper>
  );
};

export default PoliticaPrivacidad;
