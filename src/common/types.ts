/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL MODULES
  +++++++++++++++++++++++++++++++++++++++++++ */
// LINK ELEMENTS
export type LinkElementsProps = {
  label: string;
  path: string;
};

/* +++++++++++++++++++++++++++++++++++++++++++
  CUSTOM HOOKS MODULES 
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
  KEYFRAMES ANIMATION TIMING OBJECT
  +++++++++++++++++++++++++++++++++++++++++++ */

export interface AnimationTiming {
  enter: number;
  exit: number;
}

/* +++++++++++++++++++++++++++++++++++++++++++
  COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// HomePage/1-MainImageDiv
export type SliderImageProps = ImageProps & { position: string };
