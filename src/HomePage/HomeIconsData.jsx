import { CRow, CCol } from "@coreui/react";
const HomeIconsData = ({IconsInfo}) => {
    return (
        <CRow id="desktop_view">
            {IconsInfo.map((item, index) => {
                const { img, number, count, text } = item;
                return (
                    <CCol lg={4} md={4} sm={6} xsm={12} key={index}>
                        <div className="icon_info flex">
                            <div className="flex-grow-0">
                                <img src={img} alt="" />
                            </div>
                            <div className="flex-shrink-0">
                                <h2>{number} <span>{count}</span></h2>
                                <h5>{text}</h5>
                            </div>
                        </div>
                    </CCol>
                )
            })}
        </CRow>
    )
}
export default HomeIconsData;