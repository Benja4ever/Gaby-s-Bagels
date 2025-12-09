import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: React.ReactNode;
  className?: string;
};

const Button3Mini = ({ children = "Llévalo a casa", className = "", ...props }: Props) => {
  return (
    <button
      {...props}
      className={`
        flex items-center justify-center cursor-pointer
        font-ruda font-semibold
        text-[0.4rem] leading-[1rem]   /* 👈 tamaño perfecto para mobile */
        rounded-[10px]

        /* colores */
        bg-[#366140]
        text-[#F4EFE4]
        border border-[#4B4E54]

        /* padding más compacto */
        px-3 py-1    

        /* interacción */
        transition-all duration-200
        hover:bg-[#2f5438] hover:-translate-y-[1px]
        active:translate-y-0 active:scale-95

        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button3Mini;
