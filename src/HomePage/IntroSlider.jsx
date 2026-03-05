import { useState } from "react";
const IntroSlider = ({ slides, image, bgColor, boxVariant }) => {
  const [active, setActive] = useState(0);

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="mobile_screen dark" style={{ backgroundColor: bgColor }}>
      <div className="dark_img">
          <img src={image} alt="" />
      </div>
      <div className={`dark_box ${boxVariant}`}>
        <h3>{slides[active].title}</h3>
        <p>{slides[active].text}</p>

        <div className="dots">
          {slides.map((_, i) => (
            <span
              key={i}
              className={active === i ? "active" : ""}
              onClick={() => setActive(i)}
            ></span>
          ))}
        </div>

        <button className="arrow" onClick={nextSlide}>
          →
        </button>
      </div>
    </div>
  );
};

export default IntroSlider;