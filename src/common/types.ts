/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL MODELS
  +++++++++++++++++++++++++++++++++++++++++++ */
// LINK ELEMENTS
export type LinkElementsProps = {
  label: string;
  path: string;
};

/* +++++++++++++++++++++++++++++++++++++++++++
  CUSTOM HOOKS MODELS 
  +++++++++++++++++++++++++++++++++++++++++++ */
// utils/useWindowSize
export interface WindowSize {
  width: number;
  height: number;
}

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN IMAGE PROPS
  +++++++++++++++++++++++++++++++++++++++++++ */
export interface ImageProps {
  src: string;
  alt: string;
}

/* +++++++++++++++++++++++++++++++++++++++++++
  COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// HomePage/1-MainImageDiv
export type SliderImageProps = ImageProps & { showImage: boolean };
