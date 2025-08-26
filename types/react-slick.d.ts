declare module 'react-slick' {
  import { Component } from 'react';
  
  interface Settings {
    dots?: boolean;
    infinite?: boolean;
    speed?: number;
    slidesToShow?: number;
    slidesToScroll?: number;
    autoplay?: boolean;
    autoplaySpeed?: number;
    pauseOnHover?: boolean;
    responsive?: Array<{
      breakpoint: number;
      settings: Settings;
    }>;
    [key: string]: any;
  }
  
  interface SliderProps extends Settings {
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
  }
  
  class Slider extends Component<SliderProps> {}
  
  export = Slider;
}
