import { CCol, CRow } from "@coreui/react";
import socialImg from '../assets/socialMain.png';
import HomeDataSocial from "./HomeDataSocial";
const HomeSocialMobile = ({SocialInfo}) => {
    return (
          <CRow id="mobile_view">
                <CCol lg={6}>
                     {SocialInfo.map((item, index)=>{
                        const {head, mainText, para1, para2} = item;
                        return (
                           <HomeDataSocial head={head} mainText={mainText} para1={para1} para2={para2} index={index}/>
                        )
                    })}
                </CCol>
                {/* content */}
                <CCol lg={6} md={6} sm={12}>
                      <img src={socialImg} alt="" />
                </CCol>
            </CRow>
    )
}
export default HomeSocialMobile;