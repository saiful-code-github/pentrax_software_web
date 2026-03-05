import { useState } from "react";
import { ForgotPinData } from "./ForgotPinData";

const ForgotPin = () => {
  const [selected, setSelected] = useState("sms");

  return (
    <div className="mobile_screen dark forgot">
      <h3>Forgot your PIN?</h3>
      <div className="dark-forgot">
          <p>Select which contact details should we use</p>
          {/* dynamic data show */}
          {ForgotPinData.map((item, i)=>{
            const {title, icon, text, type} = item;
            return (
               <div key={i} className={`option ${selected === type ? "active" : ""}`} onClick={() => setSelected(type)}>
                  {title}
                  <h6 className="pt-2">
                        <span>{icon}</span>
                        {text}
                  </h6>
               </div>
            )
          })}
      </div>
    </div>
  );
};

export default ForgotPin;