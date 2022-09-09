const imgsBucketURL = process.env.NEXT_PUBLIC_IMAGE_BUCKET;
export const defaultLoader: ({ src }: { src: string }) => string = ({
  src,
}) => {
  return `${imgsBucketURL}${src}`;
};
