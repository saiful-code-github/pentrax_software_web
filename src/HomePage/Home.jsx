import AppScreenshot from "./AppScreenshot";
import HomeBanner from "./HomeBanner";
import HomeBlog from "./HomeBlog";
import HomeBrand from "./HomeBrand";
import HomeClient from "./HomeClient";
import HomeDegital from "./HomeDegital";
import HomeEasy from "./HomeEasy";
import HomeFeatures from "./HomeFeatures";
import HomeIcons from "./HomeIcons";
import HomePrice from "./HomePrice";
import HomeSocial from "./HomeSocial";
import Layout from "./Layout";

const Home = () => {
    return (
        <Layout>
              {/* home banner */}
              <HomeBanner/>
              {/* home features */}
              <HomeFeatures/>
              {/* social */}
              <HomeSocial/>
              {/* degital */}
              <HomeDegital/>
              {/* price */}
              <HomePrice/>
              {/* Number */}
              <HomeIcons/>
              {/* ScreenShot */}
              <AppScreenshot/>
              {/* home Easy */}
              <HomeEasy/>
              {/* Home Client */}
              <HomeClient/>
              {/* blog */}
              <HomeBlog/>
              {/* home brand */}
              <HomeBrand/>
        </Layout>
    )
}
export default Home;