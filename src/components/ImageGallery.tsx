import React, { useState } from 'react';
import { Carousel, Modal, Row, Col, Typography, Button } from 'antd';
import styled from 'styled-components';
import OptimizedImage from './OptimizedImage';
import { optimizeUnsplashUrl } from '../utils/imageOptimization';

const { Title, Text } = Typography;

const GalleryContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
`;

const GalleryItem = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  cursor: pointer;
  height: 250px;
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.02);

    .gallery-overlay {
      opacity: 1;
    }
  }
`;

const GalleryImage = styled(OptimizedImage)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const GalleryOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  opacity: 0;
  transition: opacity 0.3s;
  padding: 20px;
  text-align: center;
`;

const GalleryTitle = styled(Title)`
  color: white !important;
  margin-bottom: 10px !important;
`;

const GalleryDescription = styled(Text)`
  color: rgba(255, 255, 255, 0.9);
`;

const CategoryFilter = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 40px;
  flex-wrap: wrap;
`;

const CategoryButton = styled(Button)<{ active?: boolean }>`
  ${({ active }) =>
    active
      ? `
    background: #1890ff;
    color: white;
    border-color: #1890ff;
  `
      : ''}
`;

const ModalCarousel = styled(Carousel)`
  .slick-dots {
    bottom: 20px;

    li button {
      background: rgba(255, 255, 255, 0.5);

      &::before {
        display: none;
      }
    }

    li.slick-active button {
      background: white;
    }
  }
`;

const ModalImage = styled(OptimizedImage)`
  width: 100%;
  height: 70vh;
  object-fit: contain;
`;

const ModalInfo = styled.div`
  padding: 20px;
  background: #f8f9fa;
`;

interface ImageGalleryProps {
  images: Array<{
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    category: string;
  }>;
  layout?: 'grid' | 'carousel';
  showThumbnails?: boolean;
  enableZoom?: boolean;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({
  images,
  layout = 'grid',
  showThumbnails = true,
  enableZoom = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = ['all', ...new Set(images.map(img => img.category))];

  const filteredImages =
    selectedCategory === 'all'
      ? images
      : images.filter(img => img.category === selectedCategory);

  const handleImageClick = (index: number) => {
    if (enableZoom) {
      setCurrentImageIndex(index);
      setModalVisible(true);
    }
  };

  const renderGallery = () => {
    if (layout === 'carousel') {
      return (
        <Carousel autoplay dots className="gallery-carousel">
          {filteredImages.map((image, index) => (
            <div key={image.id}>
              <GalleryItem onClick={() => handleImageClick(index)}>
                <GalleryImage
                  src={optimizeUnsplashUrl(image.imageUrl, {
                    width: 400,
                    height: 300,
                  })}
                  alt={image.title}
                  aspectRatio="4/3"
                  placeholder="图片加载中..."
                />
                <GalleryOverlay className="gallery-overlay">
                  <GalleryTitle level={4}>{image.title}</GalleryTitle>
                  <GalleryDescription>{image.description}</GalleryDescription>
                </GalleryOverlay>
              </GalleryItem>
            </div>
          ))}
        </Carousel>
      );
    }

    return (
      <GalleryGrid>
        {filteredImages.map((image, index) => (
          <GalleryItem key={image.id} onClick={() => handleImageClick(index)}>
            <GalleryImage
              src={optimizeUnsplashUrl(image.imageUrl, {
                width: 400,
                height: 300,
              })}
              alt={image.title}
              aspectRatio="4/3"
              placeholder="图片加载中..."
            />
            <GalleryOverlay className="gallery-overlay">
              <GalleryTitle level={4}>{image.title}</GalleryTitle>
              <GalleryDescription>{image.description}</GalleryDescription>
            </GalleryOverlay>
          </GalleryItem>
        ))}
      </GalleryGrid>
    );
  };

  return (
    <GalleryContainer>
      <CategoryFilter>
        {categories.map(category => (
          <CategoryButton
            key={category}
            active={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category === 'all' ? '全部' : category}
          </CategoryButton>
        ))}
      </CategoryFilter>

      {renderGallery()}

      <Modal
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width="90%"
        style={{ top: 20 }}
      >
        <ModalCarousel
          dots
          infinite
          initialSlide={currentImageIndex}
          beforeChange={(from, to) => setCurrentImageIndex(to)}
          arrows
        >
          {filteredImages.map(image => (
            <div key={image.id}>
              <ModalImage
                src={optimizeUnsplashUrl(image.imageUrl, {
                  width: 1200,
                  height: 800,
                  quality: 90,
                })}
                alt={image.title}
                aspectRatio="3/2"
                placeholder="高清图片加载中..."
              />
              <ModalInfo>
                <Row align="middle">
                  <Col span={18}>
                    <Title level={4}>{image.title}</Title>
                    <Text>{image.description}</Text>
                  </Col>
                  <Col span={6} style={{ textAlign: 'right' }}>
                    <Text type="secondary">分类: {image.category}</Text>
                  </Col>
                </Row>
              </ModalInfo>
            </div>
          ))}
        </ModalCarousel>
      </Modal>
    </GalleryContainer>
  );
};

export default ImageGallery;
