import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Container, Button } from 'react-bootstrap';

const Hero = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
    fade: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
  };

  const slides = [
    {
      title: "30% Off For Your First",
      highlight: "Shopping For Mobile Section",
      subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800",
      buttonText: "Visit our Collections"
    },
    {
      title: "75% Off For Your First",
      highlight: "Shopping",
      subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800", // Shopping items
      buttonText: "Visit our Collections"
    },
    {
      title: "50% Off For Your First",
      highlight: "Shopping For Headphone Section",
      subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
      buttonText: "Visit our Collections"
    }
  ];

  return (
    <div style={{ backgroundColor: '#e3f2fd', padding: '80px 0' }}>
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index}>
            <Container>
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <h1 className="display-3 fw-bold mb-3">
                    {slide.title} <br />
                    <span style={{ color: '#0d6efd' }}>{slide.highlight}</span>
                  </h1>
                  <p className="lead text-muted mb-4">{slide.subtitle}</p>
                  <Button 
                    variant="dark" 
                    size="lg" 
                    className="px-5 py-3 rounded-pill fw-semibold"
                  >
                    {slide.buttonText}
                  </Button>
                </div>

                <div className="col-lg-6 text-center">
                  <img 
                    src={slide.image} 
                    alt="Offer" 
                    className="img-fluid"
                    style={{ maxHeight: '420px', objectFit: 'contain' }}
                  />
                </div>
              </div>
            </Container>
          </div>
        ))}
      </Slider>
    </div>
  );
};

// Custom Arrows
const CustomPrevArrow = (props) => {
  const { onClick } = props;
  return (
    <div 
      onClick={onClick}
      style={{
        position: 'absolute',
        left: '20px',
        top: '50%',
        transform: 'translateY(-50%)',
        fontSize: '2.5rem',
        color: '#0d6efd',
        cursor: 'pointer',
        zIndex: 10,
      }}
    >
      ←
    </div>
  );
};

const CustomNextArrow = (props) => {
  const { onClick } = props;
  return (
    <div 
      onClick={onClick}
      style={{
        position: 'absolute',
        right: '20px',
        top: '50%',
        transform: 'translateY(-50%)',
        fontSize: '2.5rem',
        color: '#0d6efd',
        cursor: 'pointer',
        zIndex: 10,
      }}
    >
      →
    </div>
  );
};

export default Hero;