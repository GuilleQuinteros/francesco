
"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";

type CarouselSlide = {
  imageUrl: string;
  alt?: string;
  caption?: string;
};

type BrandCarouselProps = {
  brandName: string;
  fallbackImage?: string;
  slides?: CarouselSlide[];
};

export function BrandCarousel({
  brandName,
  fallbackImage,
  slides = []
}: BrandCarouselProps) {
  const items =
    slides.length > 0
      ? slides
      : fallbackImage
        ? [
            {
              imageUrl: fallbackImage,
              alt: brandName,
              caption: ""
            }
          ]
        : [];

  const [activeIndex, setActiveIndex] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  // Reiniciar posición si cambia la cantidad de imágenes.
  useEffect(() => {
    setActiveIndex(0);
  }, [items.length, brandName]);

  // Avance automático cada 5 segundos.
  useEffect(() => {
    if (items.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [items.length]);

  if (!items.length) {
    return (
      <div className="brand-carousel__empty">
        <span>IMÁGENES PRÓXIMAMENTE</span>
      </div>
    );
  }

  const hasMultiple = items.length > 1;

  const goTo = (index: number) => {
    setActiveIndex((index + items.length) % items.length);
  };

  // Inicio del gesto táctil.
  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType === "mouse") return;

    touchStartX.current = event.clientX;
    touchStartY.current = event.clientY;
  };

  // Final del gesto táctil.
  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      return;
    }

    const distanceX = touchStartX.current - event.clientX;
    const distanceY = touchStartY.current - event.clientY;

    const threshold = 45;

    // Solo cambiar de imagen cuando el gesto es principalmente horizontal.
    if (
      Math.abs(distanceX) > threshold &&
      Math.abs(distanceX) > Math.abs(distanceY) * 1.2
    ) {
      if (distanceX > 0) {
        goTo(activeIndex + 1);
      } else {
        goTo(activeIndex - 1);
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  const handlePointerCancel = () => {
    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <div
      className="brand-carousel"
      aria-label={`Carrusel de ${brandName}`}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
    >
      <div className="brand-carousel__viewport">
        <div
          className="brand-carousel__track"
          style={{
            transform: `translateX(-${activeIndex * 100}%)`
          }}
        >
          {items.map((slide, index) => (
            <div
              className="brand-carousel__slide"
              key={`${slide.imageUrl}-${index}`}
            >
              <Image
                src={slide.imageUrl}
                alt={
                  slide.alt ||
                  `${brandName} - imagen ${index + 1}`
                }
                fill
                sizes="(max-width: 760px) 100vw, 33vw"
                draggable={false}
                loading={index === 0 ? "eager" : "lazy"}
              />

              {slide.caption && (
                <span className="brand-carousel__caption">
                  {slide.caption}
                </span>
              )}
            </div>
          ))}
        </div>

        {hasMultiple && (
          <>
            <button
              type="button"
              className="brand-carousel__arrow brand-carousel__arrow--prev"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Imagen anterior"
            >
              ‹
            </button>

            <button
              type="button"
              className="brand-carousel__arrow brand-carousel__arrow--next"
              onClick={() => {
                alert("La flecha está respondiendo");
                goTo(activeIndex + 1);
              }}
              aria-label="Imagen siguiente"
            >
              ›
            </button>

            <div className="brand-carousel__dots">
              {items.map((slide, index) => (
                <button
                  type="button"
                  key={`${slide.imageUrl}-dot-${index}`}
                  className={`brand-carousel__dot ${
                    index === activeIndex ? "is-active" : ""
                  }`}
                 onClick={() => {
                    alert(`Seleccionaste la imagen ${index + 1}`);
                    goTo(index);
                  }}
                  aria-label={`Ver imagen ${index + 1}`}
                  aria-current={
                    index === activeIndex ? "true" : undefined
                  }
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
