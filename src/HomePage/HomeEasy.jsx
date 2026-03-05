import { CCol, CRow } from "@coreui/react";
import easy from '../assets/easy.png';
import { EasyInfo } from "./EasyInfo";
import './HomeCss/easy.scss';
import HomeEasyData from "./HomeEasyData";
const HomeEasy = () => {
    return (
        <section id="easySec">
            <CRow>
                <CCol lg={6} md={6} sm={12}>
                    <div className="easy_img">
                        <img src={easy} alt="" />
                    </div>
                </CCol>
                {/* content */}
                <HomeEasyData EasyInfo={EasyInfo}/>
            </CRow>
        </section>
    )
}
export default HomeEasy;