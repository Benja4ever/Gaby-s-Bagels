
import LoginForm from "./login";

const Logueo = () => {
  return (
    <section className="w-full min-h-screen flex justify-center items-center bg-neutral-1">
      <div className="w-[80%] max-w-6xl flex flex-col md:flex-row rounded-xl overflow-hidden">
        
        {/* Lado izquierdo: Imagen */}
        <div className="w-full md:w-1/2">
          <img
            src="/Register/IMG-Baile Libre-1.jpg"
            alt="Colabora"
            className="w-full h-full max-h-[600px] object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Lado derecho: Formulario */}
        <div className="w-full md:w-1/2 bg-neutral-5 flex justify-center items-center p-8">
          <div className="w-full max-w-md">
            <LoginForm />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Logueo;
