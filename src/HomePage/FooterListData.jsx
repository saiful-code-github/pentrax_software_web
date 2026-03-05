const FooterListData = ({item}) => {
    return (
        <ul className="m-0 p-0">
            {item.lists.map((li, i) => (
                <li key={i}>
                    <p>{li.text}</p>
                </li>
            ))}
        </ul>
    )
}
export default FooterListData;