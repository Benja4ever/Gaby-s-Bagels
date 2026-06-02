import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: React.ReactNode;
  className?: string;
};

const Button1 = ({ children = "Botón 1", className = "", ...props }: Props) => {
  return (
    <button
      {...props}
      className={`
        flex items-center justify-center cursor-pointer
        font-raleway font-semibold
        rounded-[10px]

        /* Colores base */
        bg-[#FFFFFF] 
        text-[#4B4E54]
        border border-[#4B4E54]

        /* Tamaños responsivos */
        w-[170px] h-[36px]
        md:w-[260px] md:h-[46px]
        sm:w-[220px] sm:h-[40px]
        xs:w-[180px] xs:h-[36px] xs:text-sm

        /* Interacciones */
        transition-all duration-300 ease-out
        hover:bg-[#ab4138] hover:text-[#FFFFFF] hover:-translate-y-[2px]
        active:translate-y-0 active:scale-95

        /* Accesibilidad y compatibilidad */
        focus-visible:outline-none 
        focus-visible:ring-2 
        focus-visible:ring-[#4B4E54]/50
        motion-reduce:transform-none motion-reduce:transition-none

        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button1;
