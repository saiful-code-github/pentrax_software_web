import { CCol, CRow } from "@coreui/react";

const HomeDataFeature = ({FeatureData}) => {
    return (
        <CRow id="desktop_view">
            {FeatureData.map((item, index) => {
                    const { icon, text, para } = item;
                    return (
                        <CCol lg={4} md={4} sm={6} xsm={2} key={index}>
                            <div className="feature_info">
                                <img src={icon} alt="" />
                                <h2>{text}</h2>
                                <p>{para}</p>
                            </div>
                        </CCol>
                    )
                })
            }
        </CRow>
    )
}
export default HomeDataFeature;