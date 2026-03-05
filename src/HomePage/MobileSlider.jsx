import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const MobileSlider = ({ data, renderItem, settings }) => {

  const defaultSettings = {
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div id="mobile_view">
      <Slider {...(settings || defaultSettings)}>
        {data.map((item, index) => (
          <div key={index}>
            {renderItem(item, index)}
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default MobileSlider;