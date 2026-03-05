import { CRow,CCol } from "@coreui/react";
import BlogTextInfo from "./BlogTextInfo";
const HomeBlogData = ({BlogInfo}) => {
    return (
        <CRow id="desktop_view">
            {BlogInfo.map((item, index) => {
                const { subText, img, mainText } = item;
                return (
                    <CCol lg={6} md={6} sm={12} key={index}>
                         <BlogTextInfo subText={subText} img={img} mainText={mainText} item={item}/>
                    </CCol>
                )
            })}
        </CRow>
    )
}
export default HomeBlogData;