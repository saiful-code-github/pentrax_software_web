import { CContainer } from "@coreui/react";
import { IconsInfo } from "./IconsInfo";
import './HomeCss/icons.scss';
import HomeIconsData from "./HomeIconsData";
import HomeIconsMobile from "./HomeIconsMobile";
const HomeIcons = () => {
    return (
        <section id="iconsSec">
            <CContainer>
                {/* desktop view */}
                  <HomeIconsData IconsInfo={IconsInfo}/>  
                  {/* mobile view */}
                  <HomeIconsMobile IconsInfo={IconsInfo}/>
            </CContainer>
        </section>
    )
}
export default HomeIcons;