import { useRef } from "react";
import getImageUrl from "../utils/getImageUrl";
import "./ImageUploadGallery.css";

// Image upload gallery — validates files and manages existing/new listing photos
const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_IMAGES = 10;

const ImageUploadGallery = ({
  existingImages = [],
  newFiles = [],
  onExistingImagesChange,
  onNewFilesChange,
  imageError,
  setImageError,
  required = false,
}) => {
  const fileInputRef = useRef(null);

  const totalImages = existingImages.length + newFiles.length;

  // Restrict uploads to allowed types, size, and total count
  const handleImageSelect = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    if (selectedFiles.length === 0) {
      return;
    }

    const validFiles = [];

    for (const file of selectedFiles) {
      const extension = file.name.split(".").pop()?.toLowerCase();
      const allowedExtensions = ["jpg", "jpeg", "png", "webp"];

      if (
        !ALLOWED_IMAGE_TYPES.includes(file.type) &&
        !allowedExtensions.includes(extension)
      ) {
        setImageError(
          "Please upload valid image files (.jpg, .jpeg, .png, .webp).",
        );
        event.target.value = "";
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        setImageError("Each image must be 5MB or smaller.");
        event.target.value = "";
        return;
      }

      validFiles.push(file);
    }

    if (totalImages + validFiles.length > MAX_IMAGES) {
      setImageError(`You can upload up to ${MAX_IMAGES} images.`);
      event.target.value = "";
      return;
    }

    setImageError("");
    onNewFilesChange([...newFiles, ...validFiles]);
    event.target.value = "";
  };

  const removeExistingImage = (index) => {
    onExistingImagesChange(
      existingImages.filter((_, currentIndex) => currentIndex !== index),
    );
  };

  const removeNewFile = (index) => {
    onNewFilesChange(newFiles.filter((_, currentIndex) => currentIndex !== index));
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="image-upload-gallery">
      <div className="image-upload-gallery__upload-wrap">
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          className="image-upload-gallery__file-input"
          onChange={handleImageSelect}
          multiple
        />

        <button
          type="button"
          className="image-upload-gallery__upload-btn"
          onClick={openFilePicker}
          disabled={totalImages >= MAX_IMAGES}
        >
          Upload Image{totalImages !== MAX_IMAGES - 1 ? "s" : ""}
        </button>

        <p className="image-upload-gallery__hint">
          Up to {MAX_IMAGES} images · JPG, JPEG, PNG, WEBP · 5MB max each
          {required ? " · At least 1 required" : ""}
        </p>
      </div>

      {totalImages > 0 && (
        <div className="image-upload-gallery__preview-grid">
          {existingImages.map((image, index) => (
            <div key={`existing-${image}-${index}`} className="image-upload-gallery__preview-item">
              <img src={getImageUrl(image)} alt={`Existing ${index + 1}`} />
              <button
                type="button"
                className="image-upload-gallery__remove-btn"
                onClick={() => removeExistingImage(index)}
              >
                Remove
              </button>
            </div>
          ))}

          {newFiles.map((file, index) => (
            <div key={`${file.name}-${index}`} className="image-upload-gallery__preview-item">
              <img src={URL.createObjectURL(file)} alt={file.name} />
              <button
                type="button"
                className="image-upload-gallery__remove-btn"
                onClick={() => removeNewFile(index)}
              >
                Remove
              </button>
              <p className="image-upload-gallery__filename">{file.name}</p>
            </div>
          ))}
        </div>
      )}

      {imageError && <p className="image-upload-gallery__error">{imageError}</p>}
    </div>
  );
};

export default ImageUploadGallery;
