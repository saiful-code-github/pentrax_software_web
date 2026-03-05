import { CCol, CContainer, CRow } from "@coreui/react";
import { BlogInfo } from "./BlogInfo";
import './HomeCss/blog.scss';
import { HomeHeadInfo } from "./HomeHeadInfo";
import HomeBlogData from "./HomeBlogData";
import HomeBlogMobile from "./HomeBlogMobile";
const HomeBlog = () => {
    return (
        <section id="blogSec">
            <CContainer>
                {HomeHeadInfo.map((item, i) => (
                    <div key={i}>
                        <h6>{item.head}</h6>
                        <h2>{item.title}</h2>
                    </div>
                ))}
               {/* blog main content */}
               {/* desktop view */}
               <HomeBlogData BlogInfo={BlogInfo}/>
               {/* mobile view */}
               <HomeBlogMobile BlogInfo={BlogInfo}/>
            </CContainer>
        </section>
    )
}
export default HomeBlog;