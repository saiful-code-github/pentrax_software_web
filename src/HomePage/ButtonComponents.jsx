import { Link } from "react-router-dom";

const ButtonComponents = ({text,type="submit",onclick, to, children, className="", style, ...props}) => {
    if(to) {
        return (
            <Link to={to} className={` ${className}`} style={style} {...props}>{text}</Link>
        )
    }
    return (
         <button type={type} onClick={onclick} className={` ${className}`} style={style} {...props}>{children} {text}</button>
    )
}
export default ButtonComponents;