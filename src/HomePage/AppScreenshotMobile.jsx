import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SignInScreen from "./SignInScreen";
import IntroSlider from "./IntroSlider";
import ForgotPin from "./ForgotPin";

const AppScreenshotMobile = ({ allSliders }) => {

  const settings = {
    dots: true,
    infinite: true,
    autoplay: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div id="mobile_view">
      <Slider {...settings}>

        {/* Slide 1 - Sign In */}
        <div>
          <SignInScreen />
        </div>

        {/* Dynamic Intro Sliders */}
        {allSliders.map((item, index) => (
          <div key={index}>
            <IntroSlider
              slides={item.slides}
              image={item.image}
              bgColor="#fff"
              boxVariant={item.variant}
            />
          </div>
        ))}

        {/* Last Slide - Forgot Pin */}
        <div>
          <ForgotPin />
        </div>

      </Slider>
    </div>
  );
};

export default AppScreenshotMobile;