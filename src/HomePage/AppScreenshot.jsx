import './HomeCss/applogic.scss';
import SignInScreen from "./SignInScreen";
import IntroSlider from "./IntroSlider";
import ForgotPin from "./ForgotPin";
import { CContainer } from '@coreui/react';
import { AppHeadInfo } from './AppHeadInfo';
import AppScreenshotMobile from './AppScreenshotMobile';
import { allSliders } from './AppAllSliderData';

const AppScreenshot = () => {
  return (
    <section id="appScreenshot">
      <CContainer fluid>

        {/* Heading Section */}
        {AppHeadInfo.map((item, index) => (
          <div key={index}>
            <h4>{item.text}</h4>
            <h2>{item.title}</h2>
          </div>
        ))}

        {/* ✅ Desktop View */}
        <div className='app_main' id="desktop_view">

          <SignInScreen />

          {allSliders.map((item, index) => (
            <IntroSlider
              key={index}
              slides={item.slides}
              image={item.image}
              bgColor="#fff"
              boxVariant={item.variant}
            />
          ))}

          <ForgotPin />

        </div>

        {/* ✅ Mobile View */}
        <AppScreenshotMobile allSliders={allSliders} />

      </CContainer>
    </section>
  );
};

export default AppScreenshot;