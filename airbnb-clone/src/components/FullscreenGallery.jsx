import { useEffect, useState, useCallback } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import getImageUrl from "../utils/getImageUrl";
import "./FullscreenGallery.css";

// Fullscreen image gallery with keyboard navigation
const FullscreenGallery = ({ images, title, startIndex = 0, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(startIndex);

  const goPrevious = useCallback(() => {
    setCurrentIndex((index) => (index - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setCurrentIndex((index) => (index + 1) % images.length);
  }, [images.length]);

  // Lock page scroll and handle keyboard controls while open
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowLeft") {
        goPrevious();
      }

      if (event.key === "ArrowRight") {
        goNext();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [goNext, goPrevious, onClose]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fullscreen-gallery"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photos`}
      onClick={handleBackdropClick}
    >
      <div className="fullscreen-gallery__toolbar">
        <span className="fullscreen-gallery__counter">
          {currentIndex + 1} / {images.length}
        </span>

        <button
          type="button"
          className="fullscreen-gallery__close"
          onClick={onClose}
          aria-label="Close gallery"
        >
          <FaTimes />
        </button>
      </div>

      <div className="fullscreen-gallery__stage">
        {images.length > 1 && (
          <button
            type="button"
            className="fullscreen-gallery__nav fullscreen-gallery__nav--prev"
            onClick={goPrevious}
            aria-label="Previous photo"
          >
            <FaChevronLeft />
          </button>
        )}

        <img
          src={getImageUrl(images[currentIndex])}
          alt={`${title} ${currentIndex + 1}`}
          className="fullscreen-gallery__image"
        />

        {images.length > 1 && (
          <button
            type="button"
            className="fullscreen-gallery__nav fullscreen-gallery__nav--next"
            onClick={goNext}
            aria-label="Next photo"
          >
            <FaChevronRight />
          </button>
        )}
      </div>
    </div>
  );
};

export default FullscreenGallery;
