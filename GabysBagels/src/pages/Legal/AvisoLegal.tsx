import { useEffect } from "react";
import LayoutWrapper from "../../componentes/Layout/layoutWrapper";

const AvisoLegal = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <LayoutWrapper>
      <article className="max-w-4xl mx-auto px-6 py-12 space-y-6">
        <header className="space-y-2">
          <h1 className="titulo2 font-bold text-primary-1">
            AVISO LEGAL Y TÉRMINOS DE USO DE GABY&apos;S BAGELS
          </h1>
          <p className="parrafo text-neutral-4 leading-relaxed">
            Última actualización: 01 - 06 - 2026
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            1. Datos del Titular del Sitio Web
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            En cumplimiento del deber de información establecido en la Ley
            34/2002, de 11 de julio, de Servicios de la Sociedad de la
            Información y de Comercio Electrónico (LSSI), se informa a los
            usuarios del presente sitio web (en adelante, &quot;el Sitio
            Web&quot;) de los datos identificativos del titular:
          </p>
          <ul className="parrafo leading-relaxed text-neutral-4 list-disc list-inside space-y-1">
            <li>Titular: BLISS BAGELS SL (GABY&apos;S BAGELS)</li>
            <li>CIF: B75642884</li>
            <li>
              Domicilio Social/Fiscal: Calle Almagro 27, 4 izq, 28010 Madrid,
              España
            </li>
            <li>Email de Contacto: gabysbagels@gmail.com</li>
            <li>Teléfono: +34 619 265 309</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">2. Objeto</h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            El presente Aviso Legal regula el acceso, navegación y uso del
            Sitio Web. El acceso y uso de este Sitio Web atribuye la condición
            de usuario e implica la aceptación plena y sin reservas de todas
            las disposiciones incluidas en este Aviso Legal.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            3. Conditions de Uso
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            El acceso al Sitio Web es libre y gratuito. El usuario se
            compromete a hacer un uso adecuado del Sitio Web y de sus
            contenidos, y a no utilizarlos para:
          </p>
          <ul className="parrafo leading-relaxed text-neutral-4 list-disc list-inside space-y-1">
            <li>
              realizar actividades contrarias a la ley, la moral o el orden
              público,
            </li>
            <li>causar daños a los sistemas del Sitio Web o de terceros, ni,</li>
            <li>
              introducir o difundir virus informáticos u otros sistemas que
              puedan causar daños.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            4. Propiedad Intelectual e Industrial
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            Todos los contenidos del Sitio Web, incluyendo, entre otros,
            diseño gráfico, código fuente, logotipos, textos, imágenes y
            contenidos, son propiedad de BLISS BAGELS SL o de terceros que han
            autorizado su uso. Queda expresamente prohibida la reproducción,
            distribución, comunicación pública, transformación o cualquier otra
            forma de explotación, total o parcial, de dichos contenidos sin la
            autorización previa y por escrito de BLISS BAGELS SL.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            5. Responsabilidad del contenido
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            BLISS BAGELS SL no se responsabiliza del mal uso que se realice de
            los contenidos del Sitio Web, siendo exclusiva responsabilidad del
            usuario que access o utiliza dichos contenidos. Asimismo, BLISS
            BAGELS SL no garantiza la ausencia de errores en los contenidos ni
            que estos se encuentren permanentemente actualizados.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            6. Enlaces externos
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            El Sitio Web puede contener enlaces a páginas web de terceros.
            BLISS BAGELS SL no asume ninguna responsabilidad por el contenido,
            políticas de privacidad o prácticas de dichos sitios web externos.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="titulo4 font-bold text-lg text-neutral-4">
            7. Legislación aplicable
          </h2>
          <p className="parrafo leading-relaxed text-neutral-4">
            La relación entre BLISS BAGELS SL y el usuario se regirá por la
            legislación española vigente. Para la resolución de cualquier
            conflicto que pudiera derivarse del acceso o uso del Sitio Web, las
            partes se someterán a los juzgados y tribunales de Madrid, salvo que
            la normativa aplicable disponga otra cosa.
          </p>
        </section>
      </article>
    </LayoutWrapper>
  );
};

export default AvisoLegal;
