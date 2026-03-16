import { useState } from 'react';

let ConditionalRending = () => {

  const [age, setAge] = useState(18);
  return (
    <div>
      <h2>ConditionalRending</h2>
      {/* Conditional Rendering Using Ternary Operator  */}

{

  age > 20 ? <p>Age is greater than 20</p> : <p>Age is 20 or less</p>


}

{

  age % 2 === 0 ? <p>Age is even</p> : <p>Age is odd</p>
}


{age > 40 ||  <p>Age is either greater than 40 or less than 10</p> }
  
</div>
  );
}
export default ConditionalRending;