import { CCol } from "@coreui/react";
import ButtonComponents from "./ButtonComponents";
const HomeEasyData = ({EasyInfo}) => {
    return (
        <CCol lg={6} md={6} sm={12}>
            {EasyInfo.map((item, index) => {
                const { title, mainText, para } = item;
                return (
                    <div className="easy_content" key={index}>
                        <h5>{title}</h5>
                        <h2>{mainText}</h2>
                        <p>{para}</p>
                        {/* button */}
                        <div className="flex gap-3">
                            {item.buttons.map((btn, i) => {
                                const { text, text2, icon } = btn;
                                return (
                                    <ButtonComponents key={i} className="flex gap-2">
                                        <span>{icon}</span>
                                        <div>
                                            <h6>{text}</h6>
                                            <p>{text2}</p>
                                        </div>
                                    </ButtonComponents>
                                )
                            })}
                        </div>
                    </div>
                )
            })}
        </CCol>
    )
}
export default HomeEasyData;