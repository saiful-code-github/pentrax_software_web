import ButtonComponents from "./ButtonComponents";

const FooterLastCol = ({item, input, setInput, handleInput}) => {
    return (
        <div>
            <p>{item.formHead}</p>
            <div className="from_group">
                <input type={item.type} value={input} onChange={(e) => setInput(e.target.value)} name={item.name} id={item.name} placeholder={item.label} className="from_input" />
                <i className="bi bi-envelope" />
                <label htmlFor={item.name} className="from_floting">{item.label}</label>
                {/* button */}
                {item.buttons.map((btn, i) => (
                    <ButtonComponents type="submit" onclick={handleInput} text={btn.text} key={i} style={{ background: "var(--linear)", padding: "10px 30px", borderRadius: "25px", color: "#fff", marginTop: "25px" }} />
                ))}
            </div>
        </div>
    )
}
export default FooterLastCol;