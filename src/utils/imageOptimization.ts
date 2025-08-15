export interface ImageDimensions {
  width: number;
  height: number;
}

export interface PerformanceMetrics {
  loadTime: number;
  cacheHit: boolean;
  imageSize: number;
}

export const getOptimalImageDimensions = (
  containerWidth: number,
  containerHeight: number,
  devicePixelRatio: number = window.devicePixelRatio || 1
): ImageDimensions => {
  return {
    width: Math.round(containerWidth * devicePixelRatio),
    height: Math.round(containerHeight * devicePixelRatio),
  };
};

export const generateImageSrcSet = (
  baseUrl: string,
  widths: number[] = [320, 640, 768, 1024, 1280, 1536]
): string => {
  return widths.map(width => `${baseUrl}&w=${width} ${width}w`).join(', ');
};

export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => reject();
    img.src = src;
  });
};

export const measureImageLoadPerformance = (
  src: string,
  startTime: number
): PerformanceMetrics => {
  const loadTime = performance.now() - startTime;
  const cacheHit = loadTime < 50;

  return {
    loadTime,
    cacheHit,
    imageSize: 0,
  };
};

export const shouldUseWebP = (): boolean => {
  const canvas = document.createElement('canvas');
  return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
};

export const getOptimalImageFormat = (): 'webp' | 'jpeg' | 'png' => {
  return shouldUseWebP() ? 'webp' : 'jpeg';
};

export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const throttle = <T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

export const createImageCache = () => {
  const cache = new Map<string, HTMLImageElement>();

  const get = (src: string): HTMLImageElement | undefined => {
    return cache.get(src);
  };

  const set = (src: string, img: HTMLImageElement): void => {
    cache.set(src, img);
  };

  const has = (src: string): boolean => {
    return cache.has(src);
  };

  const clear = (): void => {
    cache.clear();
  };

  return { get, set, has, clear };
};

export const imageCache = createImageCache();

export const optimizeUnsplashUrl = (
  url: string | undefined,
  options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'auto' | 'webp' | 'jpg' | 'png';
    fit?: 'crop' | 'clip' | 'scale' | 'max';
  } = {}
): string => {
  if (!url || !url.includes('unsplash.com')) return url || '';

  const {
    width,
    height,
    quality = 80,
    format = 'auto',
    fit = 'crop',
  } = options;

  const urlObj = new URL(url);
  const params = urlObj.searchParams;

  if (width) params.set('w', width.toString());
  if (height) params.set('h', height.toString());
  params.set('q', quality.toString());
  params.set('auto', format);
  params.set('fit', fit);

  return urlObj.toString();
};

export const getContainerDimensions = (
  element: HTMLElement
): { width: number; height: number } => {
  const rect = element.getBoundingClientRect();
  return {
    width: rect.width,
    height: rect.height,
  };
};

export const calculateAspectRatio = (width: number, height: number): string => {
  const gcd = (a: number, b: number): number => {
    return b === 0 ? a : gcd(b, a % b);
  };

  const divisor = gcd(width, height);
  return `${width / divisor}/${height / divisor}`;
};
