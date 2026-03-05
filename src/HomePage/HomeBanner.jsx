import { CCol, CContainer, CRow } from "@coreui/react";
import { bannerInfo } from "./bannerInfo";
import './HomeCss/banner.scss';
import bannerimg from '../assets/banner.png';
import BannerCaptionInfo from "./BannerCaptionInfo";
import { useContext } from "react";
import { HomeDataContext } from "./HomeContext";
const HomeBanner = () => {
    const {email, setEmail, handleSubmit} = useContext(HomeDataContext)
    return (
        <section id="homeSec">
            <CContainer>
                <CRow>
                    {bannerInfo.map((item, index) => (
                        <CCol lg={5} md={6} sm={12} key={index}>
                            <BannerCaptionInfo item={item} setEmail={setEmail} email={email} handleSubmit={handleSubmit} />
                        </CCol>
                    ))}
                    <CCol lg={7} md={6} sm={12}>
                        <div className="banner_img">
                            <img src={bannerimg} alt="" className="w-full" />
                        </div>
                    </CCol>
                </CRow>
            </CContainer>
        </section>
    )
}
export default HomeBanner;