import { CContainer } from "@coreui/react";
import { ClientHeadInfo, HomeClinetInfo } from "./ClientInfo";
import './HomeCss/client.scss'
import HomeClientData from "./HomeClientData";
const HomeClient = () => {
    return (
        <section id="clientSec">
            <CContainer>
                {ClientHeadInfo.map((item, i)=>(
                   <div className="headInfo" key={i}>
                    <h6>{item.text}</h6>
                    <h2>{item.main}</h2>
                </div>
                ))}
                {/* slider */}
                <HomeClientData HomeClinetInfo={HomeClinetInfo}/>
            </CContainer>
        </section>
    )
}
export default HomeClient;