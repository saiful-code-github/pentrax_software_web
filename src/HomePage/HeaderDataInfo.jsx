import { useContext } from "react";
import { HomeDataContext } from "./HomeContext";
import {
  CContainer,
  CNavbar,
  CNavbarToggler,
} from '@coreui/react'
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';
import { HeaderInfo } from './HeaderInfo';
import HeaderData from "./HeaderData";
const HeaderDataInfo = () => {
    const  {visible, setVisible, nav, handleSection} = useContext(HomeDataContext);
    return (
        <header id="header">
      <CNavbar expand="lg" className={`${nav ? "fixed_header" : ""}`}>
      <CContainer>
       <NavLink to="/" onClick={(e)=> handleSection(e, "header")}>
          <img src={logo} alt="" className='w-[550px] h-[50px] object-cover -ml-[135px]' style={{marginLeft: "-122px"}}/>
       </NavLink>
        <CNavbarToggler onClick={() => setVisible(!visible)} />
          <HeaderData HeaderInfo={HeaderInfo} visible={visible} handleSection={handleSection}/>
      </CContainer>
    </CNavbar>
    </header>
    )
}
export default HeaderDataInfo;