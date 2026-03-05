import { CRow,CCol } from "@coreui/react";
import ButtonComponents from "./ButtonComponents";
const HomePriceData = ({PriceInfo}) => {
    return (
        <CRow id="desktop_view">
            {PriceInfo.map((item, index) => {
                const { img, price, value } = item;
                return (
                    <CCol lg={4} md={4} sm={6} xsm={12} key={index}>
                        <div className="pricing_card">
                            <img src={img} alt="" />
                            <h3>{price}</h3>
                            <span>{value}</span>
                            <ul className="m-0 p-0">
                                {item.lists.map((list, index) => {
                                    const { text } = list;
                                    return (
                                        <li key={index}>
                                            {text}
                                        </li>
                                    )
                                })}
                            </ul>
                            {/* button  */}
                            {item.buttons.map((btn, i) => {
                                const { btnText, to } = btn;
                                return (
                                    <ButtonComponents key={i} text={btnText} to={to} style={{ padding: "10px 20px" }} />
                                )
                            })}
                        </div>
                    </CCol>
                )
            })}
        </CRow>
    )
}
export default HomePriceData;