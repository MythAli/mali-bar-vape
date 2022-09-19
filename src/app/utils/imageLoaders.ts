// PATH FROM ENV VARIABLE
const imgsBucketURL = process.env.NEXT_PUBLIC_IMAGE_BUCKET;

/* +++++++++++++++++++++++++++++++++++++++++++
  DEFAULT LOADER
  +++++++++++++++++++++++++++++++++++++++++++ */
export const defaultLoader: ({ src }: { src: string }) => string = ({
  src,
}) => {
  return `${imgsBucketURL}${src}`;
};
