import BlogListInfo from "./BlogListInfo";
import MobileSlider from "./MobileSlider";

const HomeBlogMobile = ({BlogInfo}) => {
    const renderItemBlog = (item) => {
        const {subText, mainText, img } = item;
        return (
            <div className="blog_info" id="mobile_view">
            <span>{subText}</span>
            <img src={img} alt="" className="w-full h-[400px] object-cover" />
            {/* lists  */}
            <BlogListInfo mainText={mainText} item={item}/>
        </div>
        )
    }
    return (
        <MobileSlider data={BlogInfo} renderItem={renderItemBlog}/>
    )
}
export default HomeBlogMobile;