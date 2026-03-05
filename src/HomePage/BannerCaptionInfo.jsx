import ButtonComponents from "./ButtonComponents";
const BannerCaptionInfo = ({ item, setEmail, email, handleSubmit }) => {
    return (
        <section>
            <div className="banner_caption">
                <h1>{item.heading}</h1>
                <p>{item.para}</p>
                {item.input.map((field, i) => (
                    <div className="form_group" key={i}>
                        <input type={field.type} onChange={(e) => setEmail(e.target.value)} placeholder={field.text} value={email} id={field.id} className="from_input" />
                        <label htmlFor={field.id} className="flotingInput">{field.text}</label>
                        <ButtonComponents type="submit" onclick={handleSubmit} text="Start Free Trial" className="text-white rounded-[5px] cursor-pointer" style={{ padding: "10px 20px", background: "var(--baseColor)" }} />
                    </div>
                ))}
            </div>
        </section>
    )
}
export default BannerCaptionInfo;