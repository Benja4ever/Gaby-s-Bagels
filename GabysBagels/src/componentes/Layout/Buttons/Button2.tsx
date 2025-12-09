import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: React.ReactNode;
  className?: string;
};

const Button2 = ({ children = "Botón Principal", className = "", ...props }: Props) => {
  return (
    <button
      {...props}
      className={` 
        flex items-center justify-center cursor-pointer
        font-raleway font-semibold
        rounded-[10px]

        /* Colores base con códigos */
        bg-[#C66E4E]
        text-[#FFFFFF]
        border border-[#4B4E54]

        /* Responsivo */
        w-[170px] h-[36px]
        md:w-[260px] md:h-[46px]
        sm:w-[200px] sm:h-[40px]
        xs:w-[180px] xs:h-[36px] xs:text-sm

        /* Interacción */
        transition-all duration-300 ease-out
        hover:bg-[#F4EFE4] 
        hover:text-[#366140] 
        hover:-translate-y-[2px]
        active:translate-y-0 active:scale-95

        /* Accesibilidad */
        focus-visible:outline-none 
        focus-visible:ring-2 
        focus-visible:ring-[#4B4E54]/50

        motion-reduce:transform-none 
        motion-reduce:transition-none

        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button2;
