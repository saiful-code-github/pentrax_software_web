import { useState } from "react";

const SignInScreen = () => {
  const [pin, setPin] = useState("");

  const handleNumber = (num) => {
    if (pin.length < 6) {
      setPin(pin + num);
    }
  };

  const deleteNumber = () => {
    setPin(pin.slice(0, -1));
  };

  return (
    <div className="mobile_screen orange">
      <h3>Sign in</h3>
      <div className="orange_calculate">
          <p>Enter your 6 digit PIN to sign in</p>

      <div className="pin_display">
        {[...Array(6)].map((_, i) => (
          <span key={i} className={pin[i] ? "filled" : ""}></span>
        ))}
      </div>

      <div className="keypad">
        {[1,2,3,4,5,6,7,8,9].map(n => (
          <button key={n} onClick={() => handleNumber(n)}>
            {n}
          </button>
        ))}
        <button>•</button>
        <button onClick={() => handleNumber(0)}>0</button>
        <button onClick={deleteNumber}>⌫</button>
      </div>
      </div>
    </div>
  );
};

export default SignInScreen;