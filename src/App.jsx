import { Route, Routes } from "react-router-dom";
import HomeContext from "./HomePage/HomeContext";
import Home from "./HomePage/Home";

export const App = () => {
  return (
    <HomeContext>
         <Routes>
          <Route path="/" element={<Home/>}/>
     </Routes>
    </HomeContext>
  )
}
export default App;