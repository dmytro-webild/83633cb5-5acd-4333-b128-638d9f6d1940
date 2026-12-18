import React, { useEffect, useState } from "react";

export interface TransparentLogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  threshold?: number;
}

/**
 * TransparentLogo renders a logo image while removing dark/black background pixels dynamically
 * via HTML5 Canvas and CSS mix-blend-screen, making the background transparent while keeping
 * the logo graphic intact.
 */
export const TransparentLogo: React.FC<TransparentLogoProps> = ({
  src,
  alt = "Atlanta Permanent Lights",
  className = "",
  threshold = 25,
  ...props
}) => {
  const [processedSrc, setProcessedSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!src) return;
    let isMounted = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onerror = () => {
      // Fallback silently to CSS mix-blend-screen if image cannot be processed via canvas
      if (isMounted) {
        setProcessedSrc(null);
      }
    };

    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const width = img.naturalWidth || img.width;
        const height = img.naturalHeight || img.height;

        if (!width || !height) return;

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, width, height);
        const data = imgData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxVal = Math.max(r, g, b);

          if (maxVal <= threshold) {
            data[i + 3] = 0;
          } else if (maxVal < 65) {
            // Anti-alias edge transition smoothly from black to transparent
            const alphaFactor = (maxVal - threshold) / (65 - threshold);
            data[i + 3] = Math.max(0, Math.min(255, Math.floor(255 * alphaFactor)));
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const dataUrl = canvas.toDataURL("image/png");
        if (isMounted) {
          setProcessedSrc(dataUrl);
        }
      } catch {
        // Fallback to CSS mix-blend-screen if Canvas cross-origin limits apply
      }
    };

    return () => {
      isMounted = false;
    };
  }, [src, threshold]);

  return (
    <img
      src={processedSrc || src}
      alt={alt}
      className={`mix-blend-screen ${className}`}
      {...props}
    />
  );
};
