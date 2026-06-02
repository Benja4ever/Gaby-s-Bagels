import React from "react";
import { useUser } from "../../../src/context/UserContext";

const Admin: React.FC = () => {
  const { user } = useUser();

  // "Nombre Apellido1 A." usando los campos reales de Firestore
  const nombreFormateado = React.useMemo(() => {
    if (!user) return "Bienvenida";

    const nombres   = (user.nombres   || "").trim();
    const apellido1 = (user.apellido_1 || "").trim();
    const apellido2 = (user.apellido_2 || "").trim();

    const primerNombre   = nombres.split(" ").filter(Boolean)[0]   || nombres;
    const primerApellido = apellido1.split(" ").filter(Boolean)[0] || apellido1;
    const inicialAp2     = apellido2.charAt(0).toUpperCase();

    const sufijo = inicialAp2 ? ` ${inicialAp2}.` : "";
    const base   = [primerNombre, primerApellido].filter(Boolean).join(" ");
    return base ? `${base}${sufijo}` : nombres || "Bienvenida";
  }, [user]);

  return (
    <div className="w-full space-y-6">
      {/* Cabecera simple */}
      <header>
        <h1 className="text-3xl font-extrabold text-neutral-3">
          Panel administrativo
        </h1>
        <p className="text-secondary-1">Resumen general</p>
      </header>

      {/* Tarjeta de bienvenida */}
      <section className="relative bg-white/80 backdrop-blur-md border border-white/30 rounded-2xl shadow-lg p-6">
        <div className="flex items-center gap-4">
          <img
            src={user?.imagen || "/img/defaultUser.webp"}
            alt="Foto de perfil"
            className="w-14 h-14 rounded-full border border-neutral-3 object-cover"
          />
          <div>
            <p className="titulo2 font-semibold text-primary-1">
              ¡Bienvenido(a), {nombreFormateado}!
            </p>
            <p className="titulo4 text-neutral-4">
              Has accedido correctamente al área de administración.
            </p>
          </div>
        </div>

        {/* Pistas de uso */}
        <div className="mt-4 text-sm text-neutral-3">
          Usa el menú lateral para navegar por <b>Usuarios</b>, <b>Productos</b>,{" "}
          <b>Informes</b>, <b>Imágenes</b>, etc. Este módulo es visible para roles{" "}
          <code>admin</code> y <code>tecnico</code>.
        </div>
      </section>
    </div>
  );
};

export default Admin;
