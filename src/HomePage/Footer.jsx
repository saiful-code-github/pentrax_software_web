import TopFooter from "./TopFooter";
import './HomeCss/footer.scss';
import { useContext } from "react";
import { HomeDataContext } from "./HomeContext";
const Footer = () => {
    const {handleScroll, isScroll} = useContext(HomeDataContext);
    return (
        <footer id="footer">
             <TopFooter/>
             {/* top to bottom scroll */}
             <div>
                {isScroll && (
                     <button onClick={handleScroll} className="fixed bottom-[35px] right-[35px] w-[35px] h-[35px] z-50 bg-[var(--baseColor)] text-white shadow-2xl rounded-[5px]"><i className="bi bi-arrow-up"/></button>
                )}
             </div>
        </footer>
    )
}
export default Footer;