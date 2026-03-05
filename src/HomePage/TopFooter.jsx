import { CCol, CContainer, CRow } from "@coreui/react";
import { FooterInfo } from "./FooterInfo";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { HomeDataContext } from "./HomeContext";
import FooterOneCol from "./FooterOneCol";
import FooterListData from "./FooterListData";
import FooterLastCol from "./FooterLastCol";

const TopFooter = () => {
    const {handleSection, input, setInput, handleInput} = useContext(HomeDataContext);
    return (
        <section id="footerSec">
            <CContainer>
                <CRow>
                    {FooterInfo.map((item, i) => (
                        <CCol lg={3} md={4} sm={6} xsm={12} key={i}>
                            {item.img && (
                                <FooterOneCol handleSection={handleSection} item={item}/>
                            )}
                            {/* second and third col */}
                            <h4>{item.head}</h4>
                            {item.lists && (
                                <FooterListData item={item}/>
                            )}
                            {/* four col content*/}
                            {item.formHead && (
                               <FooterLastCol item={item} input={input} setInput={setInput} handleInput={handleInput}/>
                            )}
                        </CCol>
                    ))}
                </CRow>
            </CContainer>
             {/* bottom footer */}
                <div className="bottom_footer">
                    <hr />
                   <p>Copyright @ 2026 <Link> Themeies </Link> All Rights Reserved</p>
                </div>
        </section>
    )
}
export default TopFooter;