import { CContainer } from "@coreui/react";
import { BrandImages } from "./BrandImages";
import './HomeCss/brand.scss';
import HomeBrandData from "./HomeBrandData";
const HomeBrand = () => {
     return (
         <section id="brandSec">
            <CContainer>
                <HomeBrandData BrandImages={BrandImages}/>
            </CContainer>
         </section>
     )
}
export default HomeBrand;