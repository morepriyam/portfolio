import { getImageProps, type StaticImageData } from "next/image";

export type ImageAttrs = {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  decoding?: "async" | "sync" | "auto";
};

export function imageAttrs(
  src: StaticImageData,
  alt: string,
  sizes: string,
  priority?: boolean,
): ImageAttrs {
  const { props } = getImageProps({
    src,
    alt,
    sizes,
    priority,
    fetchPriority: priority ? "high" : undefined,
    quality: 80,
  });
  return {
    src: props.src,
    srcSet: props.srcSet,
    sizes: props.sizes,
    width: props.width ?? src.width,
    height: props.height ?? src.height,
    alt,
    loading: props.loading,
    fetchPriority: props.fetchPriority,
    decoding: props.decoding,
  };
}
