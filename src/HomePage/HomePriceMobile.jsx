import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ButtonComponents from "./ButtonComponents";
const HomePriceMobile = ({PriceInfo}) => {
    const settings = {
        dots: false,
        infinite: true,
        autoplay: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
    };
    return (
        <div id="mobile_view">
            <Slider {...settings}>
                {PriceInfo.map((item, index) => {
                    const { img, price, value } = item;
                    return (
                        <div lg={4} md={4} sm={6} xsm={12} key={index}>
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
                        </div>
                    )
                })}
            </Slider>
        </div>
    )
}
export default HomePriceMobile;