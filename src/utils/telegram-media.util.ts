export const isVideoMedia = (src: string): boolean =>
  /\.(mp4|mov|webm|m4v|ogg)(?:[?#].*)?$/i.test(src);
