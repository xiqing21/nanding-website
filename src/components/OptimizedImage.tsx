import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

const LazyImageContainer = styled.div<{ aspectRatio?: string }>`
  position: relative;
  overflow: hidden;
  width: 100%;
  ${({ aspectRatio }) => aspectRatio && `aspect-ratio: ${aspectRatio};`}
`;

const LazyImage = styled.img<{ loaded: boolean; hasError: boolean }>`
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: ${({ loaded }) => (loaded ? 1 : 0)};
  transition: opacity 0.3s ease-in-out;
  display: ${({ hasError }) => (hasError ? 'none' : 'block')};
`;

const Placeholder = styled.div<{ aspectRatio?: string }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-size: 14px;
  ${({ aspectRatio }) => aspectRatio && `aspect-ratio: ${aspectRatio};`}

  @keyframes loading {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }
`;

const ErrorPlaceholder = styled.div<{ aspectRatio?: string }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-size: 14px;
  border: 1px solid #e0e0e0;
  ${({ aspectRatio }) => aspectRatio && `aspect-ratio: ${aspectRatio};`}
`;

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  aspectRatio?: string;
  className?: string;
  style?: React.CSSProperties;
  onLoad?: () => void;
  onError?: () => void;
  placeholder?: string;
  loadingStrategy?: 'lazy' | 'eager';
  fadeIn?: boolean;
  retryCount?: number;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  aspectRatio,
  className,
  style,
  onLoad,
  onError,
  placeholder = '加载中...',
  loadingStrategy = 'lazy',
  fadeIn = true,
  retryCount = 3,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryAttempts, setRetryAttempts] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (loadingStrategy === 'lazy' && 'IntersectionObserver' in window) {
      observerRef.current = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting && imgRef.current) {
              imgRef.current.src = src;
              observerRef.current?.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: '50px',
          threshold: 0.1,
        }
      );

      if (imgRef.current) {
        observerRef.current.observe(imgRef.current);
      }
    }

    return () => {
      observerRef.current?.disconnect();
    };
  }, [src, loadingStrategy]);

  const handleLoad = () => {
    setLoaded(true);
    setHasError(false);
    onLoad?.();
  };

  const handleError = () => {
    if (retryAttempts < retryCount) {
      setRetryAttempts(prev => prev + 1);
      if (imgRef.current) {
        imgRef.current.src = src;
      }
    } else {
      setHasError(true);
      onError?.();
    }
  };

  const optimizedSrc = React.useMemo(() => {
    if (!src.includes('unsplash.com')) return src;

    const url = new URL(src);
    const params = url.searchParams;

    if (!params.has('auto')) {
      params.set('auto', 'format');
    }
    if (!params.has('q')) {
      params.set('q', '80');
    }
    if (width && !params.has('w')) {
      params.set('w', typeof width === 'string' ? width : width.toString());
    }
    if (height && !params.has('h')) {
      params.set('h', typeof height === 'string' ? height : height.toString());
    }
    if (!params.has('fit')) {
      params.set('fit', 'crop');
    }

    return url.toString();
  }, [src, width, height]);

  const imageStyle: React.CSSProperties = {
    width: width || '100%',
    height: height || 'auto',
    ...style,
  };

  return (
    <LazyImageContainer
      aspectRatio={aspectRatio}
      className={className}
      style={imageStyle}
    >
      {!loaded && !hasError && (
        <Placeholder aspectRatio={aspectRatio}>{placeholder}</Placeholder>
      )}

      {hasError && (
        <ErrorPlaceholder aspectRatio={aspectRatio}>
          图片加载失败
        </ErrorPlaceholder>
      )}

      <LazyImage
        ref={imgRef}
        src={loadingStrategy === 'lazy' ? '' : optimizedSrc}
        alt={alt}
        loaded={loaded && fadeIn}
        hasError={hasError}
        onLoad={handleLoad}
        onError={handleError}
        loading={loadingStrategy}
        decoding="async"
      />
    </LazyImageContainer>
  );
};

export default OptimizedImage;
