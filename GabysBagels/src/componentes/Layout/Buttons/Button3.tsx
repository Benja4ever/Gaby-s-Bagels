import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: React.ReactNode;
  className?: string;
};

const Button3 = ({ children = "Llévalo a casa", className = "", ...props }: Props) => {
  return (
    <button
      {...props}
      className={`
        flex items-center justify-center cursor-pointer
        font-raleway font-semibold
        rounded-[10px]

        /* --- COLORES BASE --- */
        bg-[#366140]
        text-[#F4EFE4]
        border border-[#4B4E54]

        /* --- TAMAÑOS RESPONSIVOS --- */
        w-[170px] h-[36px] text-sm         /* Mobile */
        sm:w-[200px] sm:h-[40px] sm:text-base   /* Tablet */
        md:w-[260px] md:h-[46px] md:text-base   /* Desktop */

        /* --- INTERACCIONES --- */
        transition-all duration-200
        hover:bg-[#2F5337] hover:-translate-y-[2px]
        active:translate-y-0 active:scale-95

        /* --- ACCESIBILIDAD --- */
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

export default Button3;
