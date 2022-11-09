// PATH FROM ENV VARIABLE
const IMGS_BUCKET_URL = process.env.NEXT_PUBLIC_IMAGE_BUCKET;

/* +++++++++++++++++++++++++++++++++++++++++++
  DEFAULT LOADER
  +++++++++++++++++++++++++++++++++++++++++++ */
export const defaultLoader: ({ src }: { src: string }) => string = ({
  src,
}) => {
  return `${IMGS_BUCKET_URL}${src}`;
};
