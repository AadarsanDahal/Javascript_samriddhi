import { useState } from "react";

let Profile = () => {

  let [count , setCount] = useState(0);

  return (
    <div >
      <h1>Profile {count} </h1>
      {count %2 ===0 ?<h2>"Even Number"</h2> : <h2> "Odd Number"</h2>}
   
      <button onClick={ () => { setCount(count + 1); console.log("count " ,count+1);

      
       } }
       >Increment</button> 
    </div>
  )


}

export default Profile;