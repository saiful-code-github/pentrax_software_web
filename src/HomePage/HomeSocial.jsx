import { CCol, CRow } from "@coreui/react";
import socialImg from '../assets/socialMain.png';
import { SocialInfo } from "./SocialInfo";
import './HomeCss/social.scss'
import HomeDataSocial from "./HomeDataSocial";
import HomeSocialMobile from "./HomeSocialMobile";
const HomeSocial = () => {
    return (
        <section id="socialSec">
            {/* desktop view */}
            <CRow id="desktop_View">
                <CCol lg={6}>
                    <img src={socialImg} alt="" />
                </CCol>
                {/* content */}
                <CCol lg={6} md={6} sm={12}>
                    {SocialInfo.map((item, index)=>{
                        const {head, mainText, para1, para2} = item;
                        return (
                           <HomeDataSocial head={head} mainText={mainText} para1={para1} para2={para2} index={index}/>
                        )
                    })}
                </CCol>
            </CRow>
            {/* mobile view */}
            <HomeSocialMobile SocialInfo={SocialInfo}/>
        </section>
    )
}
export default HomeSocial;