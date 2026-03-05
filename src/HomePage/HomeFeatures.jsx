import { CCol, CContainer, CRow } from "@coreui/react";
import { FeatureHeadInfo, FeatureData } from "./FeatureHeadInfo";
import './HomeCss/feature.scss';
import HomeDataFeature from "./HomeDataFeature";
import HomeFeatureMobile from "./HomeFeatureMobile";
const HomeFeatures = () => {
    return (
        <section id="featureSec">
              <CContainer>
                    <CRow>
                        <CCol lg={12}>
                            {FeatureHeadInfo.map((item, index)=>(
                                <div className="feature_head" key={index}>
                                 <h4>{item.text}</h4>
                                 <h2>{item.head}</h2>
                               </div>
                            ))}
                        </CCol>
                    </CRow>
                    {/* content */}
                        <HomeDataFeature FeatureData={FeatureData}/>
                        {/* mobile view */}
                        <HomeFeatureMobile FeatureData={FeatureData}/>
              </CContainer>
        </section>
    )
}
export default HomeFeatures;