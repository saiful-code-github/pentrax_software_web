import MobileSlider from "./MobileSlider";

const HomeFeatureMobile = ({ FeatureData }) => {

  const renderFeature = (item) => {
    const { icon, text, para } = item;

    return (
      <div className="feature_info">
        <img src={icon} alt="" />
        <h2>{text}</h2>
        <p>{para}</p>
      </div>
    );
  };

  return (
    <MobileSlider
      data={FeatureData}
      renderItem={renderFeature}
    />
  );
};

export default HomeFeatureMobile;