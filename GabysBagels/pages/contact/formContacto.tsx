import { Helmet } from "react-helmet-async";
import { useState } from "react";

const FormularioContacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    telefono: "",
    correo: "",
    origen: "",
    necesidad: "",
    mensaje: "",
    consentimiento: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    const fieldValue =
      type === "checkbox" && "checked" in e.target
        ? (e.target as HTMLInputElement).checked
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));
  };

  const enviarFormulario = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/briefs/brief-inicial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("✅ Formulario enviado con éxito");
        setFormData({
          nombre: "",
          empresa: "",
          telefono: "",
          correo: "",
          origen: "",
          necesidad: "",
          mensaje: "",
          consentimiento: false,
        });
      } else {
        alert("❌ Error al enviar el formulario");
      }
    } catch (err) {
      console.error("Error al enviar formulario:", err);
    }
  };

  return (
    <>
      <Helmet>
        <title>NeoDigitalCrea | Contacto</title>
        <meta name="description" content="Formulario de contacto personalizado para conectar con NeoDigital Crea." />
        <meta name="keywords" content="formulario, contacto, digital, soluciones" />
      </Helmet>

      <div className="w-full h-[800px] bg-black text-white flex justify-center items-center">
        <div className="w-[80%] h-full flex flex-col lg:flex-row items-center lg:items-stretch">
          {/* Lado Izquierdo: Imagen */}
          <div className="w-full lg:w-[40%] flex justify-center items-center">
            <div className="w-[100%] h-[90%]">
              <img
                src="/imgContacto/contactGirl.webp"
                alt="Contacto"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Lado Derecho: Formulario */}
          <div className="w-full lg:w-[60%] flex justify-center items-center">
            <div className="w-[100%] h-[90%] bg-[#D8E0EE] p-4">
              <div className="w-[90%] h-full border border-[#0F172A] mx-auto p-4">
                <div className="w-[90%] mx-auto">
                  <form className="space-y-4" onSubmit={enviarFormulario}>
                    {/* Inputs principales */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
                      <input
                        name="nombre"
                        type="text"
                        placeholder="Nombre y Apellido *"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                        className="p-3 border border-[#0F172A] text-[#0F172A] rounded w-full bg-transparent"/>
                      <input
                        name="telefono"
                        type="text"
                        placeholder="Teléfono de contacto *"
                        value={formData.telefono}
                        onChange={handleChange}
                        required
                        className="p-3 border border-[#0F172A] text-[#0F172A] rounded w-full bg-transparent"/>
                      <input
                        name="correo"
                        type="email"
                        placeholder="E-mail *"
                        value={formData.correo}
                        onChange={handleChange}
                        required
                        className="p-3 border border-[#0F172A] text-[#0F172A] rounded w-full bg-transparent"/>
                    </div>
                    {/* Empresa en línea separada */}
                    <input
                      name="empresa"
                      type="text"
                      placeholder="¿Cuál es tu emprendimiento o empresa?"
                      value={formData.empresa}
                      onChange={handleChange}
                      className="p-3 border border-[#0F172A] text-[#0F172A] rounded w-full bg-transparent"/>
                    {/* Select: Origen */}
                    <select
                      name="origen"
                      value={formData.origen}
                      onChange={handleChange}
                      required
                      className="p-3 border border-[#0F172A] text-[#0F172A] rounded w-full bg-transparent">
                      <option value="">¿Cómo nos has conocido?</option>
                      <option value="redes">Redes Sociales</option>
                      <option value="amigos">Amigos o Familia</option>
                      <option value="publicidad">Publicidad</option>
                    </select>
                    {/* Select: Necesidad */}
                    <select
                      name="necesidad"
                      value={formData.necesidad}
                      onChange={handleChange}
                      required
                      className="p-3 border border-[#0F172A] text-[#0F172A] rounded w-full bg-transparent">
                      <option value="">¿Cuál sería tu principal necesidad?</option>
                      <option value="ventas">Generar ventas</option>
                      <option value="visibilidad">Mayor visibilidad</option>
                      <option value="pagos">Pagos online</option>
                      <option value="otros">Otros</option>
                    </select>
                    {/* Mensaje */}
                    <textarea
                      name="mensaje"
                      placeholder="Mensaje*"
                      value={formData.mensaje}
                      onChange={handleChange}
                      required
                      className="p-3 border border-[#0F172A] text-[#0F172A] rounded w-full h-24 resize-none bg-transparent"/>
                    {/* Consentimiento */}
                    <div className="flex items-center space-x-2">
                      <input
                        name="consentimiento"
                        type="checkbox"
                        checked={formData.consentimiento}
                        onChange={handleChange}
                        required
                        className="form-checkbox border-[#0F172A]"/>
                      <span className="text-sm text-[#0F172A]">
                        Acepto los Términos y condiciones...
                      </span>
                    </div>
                    <p className="text-xs text-[#0F172A] mt-4">
                      Los datos personales que nos facilita serán tratados por NeoDigital Crea para la gestión de su solicitud previo su consentimiento. Puede ejercer sus derechos a través de gestion.administrativa@NeoDigitalCrea.com.
                    </p>
                    {/* Botón */}
                    <button
                      type="submit"
                      className="font-boton w-full p-3 mt-2 bg-[#0F172A] border border-[#0F172A] text-white rounded hover:bg-[#433BFF] transition-colors cursor-pointer">
                      Enviar Formulario
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FormularioContacto;