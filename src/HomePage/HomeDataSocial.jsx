import ButtonComponents from "./ButtonComponents";

const HomeDataSocial = ({ head, mainText, para1, para2, index }) => {
    return (
        <div className="social_info" key={index}>
            <h4>{head}</h4>
            <h2>{mainText}</h2>
            <p>
                {para1}
            </p>
            <p>
                {para2}
            </p>
            <ButtonComponents text="Explore Now" className="text-[var(--baseColor)]" style={{ padding: "10px 25px", background: "var(--btn)" }} />
        </div>
    )
}
export default HomeDataSocial;