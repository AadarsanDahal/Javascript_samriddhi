
import { useRef } from "react";

const UncontrolledForm = () => {

    const FullName = useRef(null);
    const handelShowFullName = () => {
        alert("Your full name is " + FullName.current.value);
    }
  return (
    <div>

      <h2>Uncontrolled Form Enter your full name    </h2>
        <input type="text" name="fullName" placeholder="Yourname" ref={FullName} />
        <button onClick={handelShowFullName}>Show Full name </button>
        <p>Full name : {FullName.current && FullName.current.value}</p>
    </div>
  );
};
//das

export default UncontrolledForm;