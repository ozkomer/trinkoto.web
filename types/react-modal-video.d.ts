declare module 'react-modal-video' {
  import { Component } from 'react';
  
  interface ModalVideoProps {
    channel?: string;
    isOpen?: boolean;
    videoId?: string;
    onClose?: () => void;
    ratio?: string;
    [key: string]: any;
  }
  
  class ModalVideo extends Component<ModalVideoProps> {}
  
  export = ModalVideo;
}
