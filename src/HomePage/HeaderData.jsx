import { CCollapse, CNavbarNav, CNavItem } from "@coreui/react";
import { NavLink } from 'react-router-dom';
import ButtonComponents from "./ButtonComponents";
const HeaderData = ({HeaderInfo, visible, handleSection}) => {
    return (
         <CCollapse className="navbar-collapse" visible={visible}>
          <CNavbarNav className="ms-auto" style={{paddingRight: "15px"}}>
            {HeaderInfo.map((item, index)=>(
                <CNavItem key={index}>
                  <NavLink to={item.link} onClick={(e) => handleSection(e, item.link)}>
                  {item.text}
              </NavLink>
            </CNavItem>
            ))}
          </CNavbarNav>
           {/* button */}
           <ButtonComponents onclick={(e)=> handleSection(e, "footerSec")} text="Contact Now" className='flex justify-end mr-2 text-[var(--baseColor)]' style={{background: "var(--btn)", padding: "10px 15px"}}/>
        </CCollapse>
    )
 }
 export default HeaderData;