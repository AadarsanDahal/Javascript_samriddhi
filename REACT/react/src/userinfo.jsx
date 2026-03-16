// import { react } from 'react';

const Userinfo = (props) => {
  return (
  
    <div>

        <h2>User info here</h2>
        <p>name : {props.name}</p>
        <p>age : {props.age}</p>
        <p>address : {props.address}</p>
    </div>
  );
};

export default Userinfo;