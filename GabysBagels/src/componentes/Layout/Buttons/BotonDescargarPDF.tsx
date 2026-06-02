import { Icon } from "@iconify/react";

type BotonDescargarPDFProps = {
  pdfUrl: string;
  fileName?: string;
  className?: string;
};

const BotonDescargarPDF = ({
  pdfUrl,
  fileName = "Tabla_Alergenos_Gabys_Bagels.pdf",
  className = "",
}: BotonDescargarPDFProps) => {
  if (!pdfUrl) return null;

  return (
    <a
      href={pdfUrl}
      download={fileName}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex items-center justify-center gap-2
        font-raleway font-semibold
        rounded-[10px]
        px-6 py-3
        md:px-8 md:py-3.5
        bg-[#ab4138] text-[#FFFFFF]
        border border-[#4B4E54]
        transition-all duration-300 ease-out
        hover:bg-[#F4EFE4] hover:text-[#366140] hover:-translate-y-[2px]
        active:translate-y-0 active:scale-95
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B4E54]/50
        motion-reduce:transform-none motion-reduce:transition-none
        ${className}
      `}
    >
      <Icon icon="mdi:download" width={22} height={22} aria-hidden="true" />
      <span className="titulo4">Descargar PDF</span>
    </a>
  );
};

export default BotonDescargarPDF;
