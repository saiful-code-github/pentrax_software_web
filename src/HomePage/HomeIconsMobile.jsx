import MobileSlider from "./MobileSlider";

const HomeIconsMobile = ({ IconsInfo }) => {

  const renderIcons = (item) => {
    const { img, number, count, text } = item;

    return (
      <div className="icon_info flex">
        <div className="flex-grow-0">
          <img src={img} alt="" />
        </div>
        <div className="flex-shrink-0">
          <h2>{number} <span>{count}</span></h2>
          <h5>{text}</h5>
        </div>
      </div>
    );
  };

  return (
    <MobileSlider
      data={IconsInfo}
      renderItem={renderIcons}
    />
  );
};

export default HomeIconsMobile;