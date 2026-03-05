import { CCol, CRow } from "@coreui/react";
import './HomeCss/degital.scss';
import digitalimg from '../assets/digital.png';
import { DegitalInfo } from "./DegitalInfo";
import HomeDigitalData from "./HomeDigitalData";

const HomeDegital = () => {
    return (
        <section id="digitalSec">
            {/* desktop view */}
            <CRow>
                <CCol lg={6} md={6} sm={12}>
                    {DegitalInfo.map((item, index) => {
                        const { head, mainText, para } = item;
                        return (
                            <HomeDigitalData index={index} head={head} mainText={mainText} para={para} item={item}/>
                        )
                    })}
                </CCol>
                {/* degital image */}
                <CCol lg={6} md={6} sm={12}>
                    <img src={digitalimg} alt="" />
                </CCol>
            </CRow>
        </section>
    )
}
export default HomeDegital;