import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { DotButton, useDotButton } from './EmblaCarouselDotButton'

export default function Carousel({ options }) {
    const slides = [
        '/wedgijwr 12.png',
        '/wedgijwr 4.png',
        '/wedgijwr 10.png',
    ]
    const [emblaRef, emblaApi] = useEmblaCarousel(
        { loop: true, ...options,align: 'start' },
        [Autoplay({ delay: 3000 })]
    );

    const { selectedIndex, scrollSnaps, onDotButtonClick } =
        useDotButton(emblaApi)

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
    return (
        <div className="relative w-full max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
                <div className="flex">
                    {slides.map((src, idx) => (
                        <div key={idx} className="flex-[0_0_100%] h-64 sm:h-80 md:h-96">
                            <img src={src} alt={`slide-${idx}`} className="w-full h-full object-cover" />
                        </div>
                    ))}
                </div>
            </div>
            <div className="embla__controls">
                <div className="embla__dots flex justify-center mt-4">
                    {scrollSnaps.map((_, index) => (
                        <DotButton
                            key={index}
                            onClick={() => onDotButtonClick(index)}
                            className={`w-3 h-3 rounded-full mx-1 transition-colors duration-300 ${index === selectedIndex ? 'bg-[#5D9BAA]' : 'bg-gray-300'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
