import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { RideOfferCard, type RideOfferProps } from './RideOfferCard';

export const RideOffersSlider: React.FC<{ offers: RideOfferProps[] }> = ({ offers }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [cardWidthPx, setCardWidthPx] = useState(239);
  const totalPages = Math.ceil(offers.length / 2);

  useEffect(() => {
    const updateWidth = () => {
      if (scrollRef.current) {
        // We want exactly 2 cards to fit in the visible area.
        // Container width = 2 * cardWidth + 1 * gap (16px)
        const availableWidth = scrollRef.current.clientWidth;
        setCardWidthPx((availableWidth - 16) / 2);
      }
    };
    
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const containerWidth = scrollRef.current.clientWidth + 16; // Add gap
      const page = Math.round(scrollLeft / containerWidth);
      setCurrentPage(page);
    }
  };

  const scrollToPage = (pageIndex: number) => {
    if (scrollRef.current) {
      const containerWidth = scrollRef.current.clientWidth + 16;
      scrollRef.current.scrollTo({
        left: pageIndex * containerWidth,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="slider-wrapper" style={{ position: 'relative', width: '100%', boxSizing: 'border-box' }}>
      
      {/* Left Arrow */}
      <button 
        onClick={() => scrollToPage(Math.max(0, currentPage - 1))}
        disabled={currentPage === 0}
        style={{ 
          position: 'absolute',
          left: '-12px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'transparent', 
          border: 'none', 
          width: '32px', 
          height: '32px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          cursor: currentPage === 0 ? 'not-allowed' : 'pointer',
          opacity: currentPage === 0 ? 0 : 1,
          zIndex: 10
        }}
      >
        <ChevronLeft size={24} color="#11181c" />
      </button>

      <div 
        className="ride-offers-scroll" 
        ref={scrollRef} 
        onScroll={handleScroll}
        style={{ width: '100%' }}
      >
        {offers.map((offer, index) => (
          <div key={index} style={{ flexShrink: 0, width: `${cardWidthPx}px` }}>
            <RideOfferCard {...offer} />
          </div>
        ))}
      </div>
      
      {/* Right Arrow */}
      <button 
        onClick={() => scrollToPage(Math.min(totalPages - 1, currentPage + 1))}
        disabled={currentPage === totalPages - 1}
        style={{ 
          position: 'absolute',
          right: '-12px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'transparent', 
          border: 'none', 
          width: '32px', 
          height: '32px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          cursor: currentPage === totalPages - 1 ? 'not-allowed' : 'pointer',
          opacity: currentPage === totalPages - 1 ? 0 : 1,
          zIndex: 10
        }}
      >
        <ChevronRight size={24} color="#11181c" />
      </button>

      {/* Dots Indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '16px', gap: '8px' }}>
        {Array.from({ length: totalPages }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => scrollToPage(idx)}
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: currentPage === idx ? '#11181c' : '#e5e7eb',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              transition: 'background 0.2s ease-in-out, transform 0.2s ease',
              transform: currentPage === idx ? 'scale(1.3)' : 'scale(1)'
            }}
          />
        ))}
      </div>
    </div>
  );
};
