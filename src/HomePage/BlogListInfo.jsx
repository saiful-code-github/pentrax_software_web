const BlogListInfo = ({mainText, item}) => {
    return (
        <div className="overlay_info">
            <div className="flex gap-4">
                {item.lists.map((list, i) => {
                    const { icon, text } = list;
                    return (
                        <div className="blog_content flex" key={i}>
                            <div className="flex">
                                <p>{icon}</p>
                                <h5>{text}</h5>
                            </div>
                        </div>
                    )
                })}
            </div>
            <h3>{mainText}</h3>
        </div>
    )
}
export default BlogListInfo;