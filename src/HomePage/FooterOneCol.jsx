import { Link } from "react-router-dom";
const FooterOneCol = ({handleSection, item}) => {
    return (
        <div>
            <img onClick={(e) => handleSection(e, "header")} src={item.img} alt="" className="w-full cursor-pointer" />
            <p>
                {item.para}
            </p>
            {item.numbers.map((btn, i) => (
                <span key={i}><Link to={btn.link}>{btn.number}</Link></span>
            ))}
        </div>
    )
}
export default FooterOneCol;