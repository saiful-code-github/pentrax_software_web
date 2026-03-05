import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const HomeClientData = ({HomeClinetInfo}) => {
    var settings = {
        dots: false,
        infinite: true,
        autoplay:true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide: 0,
        centerMode: true,
        centerPadding: "0px", 
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };
    return (
         <Slider {...settings}>
                {HomeClinetInfo.map((item, index) => {
                    const { icon, img, para, profession, name } = item;
                    return (
                        <div key={index} className="client_info">
                            <span>{icon}</span>
                            <p>{para}</p>
                            <div className="flex">
                                 <div className="flex-grow-0">
                                      <img src={img} alt="" />
                                 </div>
                                 <div className="flex-shrink-0">
                                       <h5>{name}</h5>
                                       <h4>{profession}</h4>
                                 </div>
                            </div>
                        </div>
                    )
                })}
            </Slider>
    )
}
export default HomeClientData;