import {CContainer } from "@coreui/react";
import { PriceHeadInfo, PriceInfo } from "./PriceInfo";
import './HomeCss/price.scss';
import HomePriceData from "./HomePriceData";
import HomePriceMobile from "./HomePriceMobile";
const HomePrice = () => {
    return (
        <section id="priceSec">
               <CContainer>
                {PriceHeadInfo.map((item, index)=>(
                      <div className="text-center" key={index}>
                          <h4>{item.text}</h4>
                          <h2>{item.head}</h2>
                     </div>
                ))}
                  {/* price main content */}
                  {/* desktop view */}
                  <HomePriceData PriceInfo={PriceInfo}/>
                  {/* mobile view */}
                  <HomePriceMobile PriceInfo={PriceInfo}/>
               </CContainer>
        </section>
    )
}
export default HomePrice;