import { createContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const HomeDataContext = createContext();
const HomeContext = ({children}) => {
    const [visible, setVisible] = useState(false);
    const [isScroll, setIsScroll] = useState(false);
    const [nav, setNav] = useState(false);
    // banner input
    const [email, setEmail] = useState("");
    // footer input
    const [input, setInput] = useState("")
    const navigate = useNavigate();
    const location = useLocation();
    const handleScroll = () => {
        window.scrollTo({
            top:0,
            behavior: "smooth"
        })
    }
    const scrollToptoBottom = () =>{
        if(document?.body?.scrollTop || document?.documentElement?.scrollTop > 100) {
            setIsScroll(true)
        }else{
            setIsScroll(false)
        }
    }
    useEffect(()=>{
        window.addEventListener("scroll", scrollToptoBottom);
        return () => window.removeEventListener("scroll", scrollToptoBottom)
    },[]);
    const headerScroll = () => {
         if(document?.body?.scrollTop || document?.documentElement?.scrollTop > 50){
            setNav(true)
         }else{
            setNav(false)
         }
    }
    useEffect(()=>{
       window.addEventListener("scroll",headerScroll);
       return () => window.removeEventListener('scroll', headerScroll)
    },[]);
    const handleSection = (e, sectionId) => {
         e.preventDefault();
         setVisible(false);
         if(location?.pathname === "/"){
            navigate("/");
            setTimeout(() => {
                const section = document.getElementById(sectionId);
                if(section){
                     section.scrollIntoView({behavior: "smooth", block: "start"})
                }
            }, 200);
         }else{
            const section = document.getElementById(sectionId);
            if(section){
                section.scrollIntoView({behavior: "smooth", block: "start"})
            }
         }

    }
    // banner mail submit
     const handleSubmit = (e) => {
        e.preventDefault();
        if(!email?.trim()) return alert("please fill the input");
        console.log("Banner mail:", email);
        setEmail("")
     }
    //  footer mail submit
    const handleInput = (e) => {
        e.preventDefault();
        if(!input?.trim()) return alert("please fill the input");
        console.log("Footer Mail:", input);
        setInput("")
    }
    return (
        <HomeDataContext Provider value={{visible, setVisible, handleScroll, isScroll, nav, handleSection, email, setEmail, handleSubmit, input, setInput, handleInput}}>
              {children}
        </HomeDataContext>
    )
}
export default HomeContext;