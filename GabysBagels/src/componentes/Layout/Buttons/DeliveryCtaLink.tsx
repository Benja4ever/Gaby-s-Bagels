import { Link } from "react-router-dom";

type DeliveryCtaLinkProps = {
  variant?: "desktop" | "mobile" | "header";
  className?: string;
};

const DeliveryCtaLink = ({
  variant = "desktop",
  className = "",
}: DeliveryCtaLinkProps) => {
  const baseClasses =
    variant === "mobile"
      ? `
        flex items-center justify-center cursor-pointer
        font-ruda font-semibold text-[0.4rem] leading-[1rem]
        rounded-[10px] bg-[#366140] text-[#F4EFE4] border border-[#4B4E54]
        px-3 py-1 transition-all duration-200
        hover:bg-[#2f5438] hover:-translate-y-[1px]
        active:translate-y-0 active:scale-95
      `
      : variant === "header"
        ? `
        flex items-center justify-center cursor-pointer
        font-raleway font-semibold rounded-[10px]
        bg-[#F4EFE4] text-[#4B4E54] border border-[#4B4E54]
        w-[170px] h-[36px] md:w-[260px] md:h-[46px]
        sm:w-[220px] sm:h-[40px] transition-all duration-300 ease-out
        hover:bg-[#ab4138] hover:text-[#F4EFE4] hover:-translate-y-[2px]
        active:translate-y-0 active:scale-95
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B4E54]/50
      `
        : `
        flex items-center justify-center cursor-pointer
        font-raleway font-semibold rounded-[10px]
        bg-[#366140] text-[#F4EFE4] border border-[#4B4E54]
        w-[170px] h-[36px] text-sm sm:w-[200px] sm:h-[40px] sm:text-base
        md:w-[260px] md:h-[46px] md:text-base
        transition-all duration-200 hover:bg-[#2F5337] hover:-translate-y-[2px]
        active:translate-y-0 active:scale-95
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B4E54]/50
      `;

  return (
    <Link
      to="/home#encuentranos"
      state={{ action: "delivery" }}
      className={`${baseClasses} ${className}`}
    >
      Pídelo a casa
    </Link>
  );
};

export default DeliveryCtaLink;
