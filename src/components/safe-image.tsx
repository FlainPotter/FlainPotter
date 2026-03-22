"use client";

import { ImgHTMLAttributes, useEffect, useState } from "react";

const PLACEHOLDER = "/placeholder-image.svg";

type SafeImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "onError"> & {
  src: string;
};

export function SafeImage({ src, alt, ...rest }: SafeImageProps) {
  const [uri, setUri] = useState(src);

  useEffect(() => {
    setUri(src);
  }, [src]);

  return (
    <img
      {...rest}
      src={uri}
      alt={alt}
      onError={() => {
        setUri((prev) => (prev === PLACEHOLDER ? prev : PLACEHOLDER));
      }}
    />
  );
}
