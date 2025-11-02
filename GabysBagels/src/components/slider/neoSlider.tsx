import { useState } from 'react';

interface Image {
  url: string;
  alt: string;
}

interface ImageSliderProps {
  images: Image[];
}

export default function ImageSlider({ images }: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const goToPrevious = (): void => {
    const isFirstImage = currentIndex === 0;
    const newIndex = isFirstImage ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = (): void => {
    const isLastImage = currentIndex === images.length - 1;
    const newIndex = isLastImage ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    <div className="relative max-w-2xl mx-auto">
      {/*Imagen principal*/}
      <div className="overflow-hidden shadow-lg">
        <img
          src={images[currentIndex].url}
          alt={images[currentIndex].alt}
          className="w-full h-96 object-cover transition-opacity duration-300"
        />
      </div>

      {/*Flechas de navegación*/}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-[#8580FF] transition-colors duration-300 cursor-pointer"
        aria-label="Previous image"
      >
        ❮
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-[#8580FF] transition-colors duration-300 cursor-pointer"
        aria-label="Next image"
      >
        ❯
      </button>

      {/*Indicadores de puntos*/}
      <div className="flex justify-center mt-4 space-x-2 cursor-pointer">
        {images.map((_, index: number) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full ${currentIndex === index ? 'bg-[#433BFF]' : 'bg-[#C8C5FF]'}`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}