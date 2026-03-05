const HomeDigitalData = ({head, mainText, para, index, item}) => {
    return (
        <div className="digi_info" key={index}>
            <h4>{head}</h4>
            <h2>{mainText}</h2>
            <p>
                {para}
            </p>
            <div className="grid grid-cols-2">
                {item.degiIcon.map((iconItem, index) => {
                    const { icon, name, para, bgColor } = iconItem;
                    return (
                        <div className="main-box" key={index}>
                            <div className="flex-grow-1">
                                <span style={{ backgroundColor: bgColor }}>{icon}</span>
                            </div>
                            <div className="flex-shrink-0">
                                <h5>{name}</h5>
                                <p>
                                    {para}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
export default HomeDigitalData;