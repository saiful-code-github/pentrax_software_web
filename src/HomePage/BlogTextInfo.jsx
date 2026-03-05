import BlogListInfo from "./BlogListInfo";

const BlogTextInfo = ({subText, img, mainText, item}) => {
    return (
        <div className="blog_info">
            <span>{subText}</span>
            <img src={img} alt="" className="w-full h-[400px] object-cover" />
            {/* lists  */}
            <BlogListInfo mainText={mainText} item={item}/>
        </div>
    )
}
export default BlogTextInfo;