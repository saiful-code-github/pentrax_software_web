import { CRow, CCol } from "@coreui/react";
import HomeDigitalData from "./HomeDigitalData";
const HomeDigitalMobile = ({DegitalInfo, digitalimg}) => {
    return (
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
    )
}
export default HomeDigitalMobile;