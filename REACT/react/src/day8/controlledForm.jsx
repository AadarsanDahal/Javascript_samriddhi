import { useState } from 'react';

const ControlledForm = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullname, setFullname] = useState("");
    const handleRegister = (e) => {
        e.preventDefault()
        
        if (!email || !password || !fullname) {
            alert("Please fill in all fields");
            return;
        }


        alert(`Email: ${email}, Password: ${password}, Fullname: ${fullname}`);
    }


  return (
    <div>
      <h2>Register From</h2>
      <form action="" onSubmit={handleRegister}>

        <div className='my-form-field'>
            <label htmlFor=""> Email</label>
            <input type="email" name="email" placeholder='enter your email ' value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

          <div className='my-form-field'>
            <label htmlFor=""> Password</label>
            <input type="password" name="password" placeholder='enter your password ' value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

          <div className='my-form-field'>
            <label htmlFor=""> Fullname</label>
            <input type="text" name="fullname" placeholder='enter your fullname ' value={fullname} onChange={(e) => setFullname(e.target.value)} />
        </div>

        <button type="submit">Register</button>

      </form>
    </div>
  );
};

export default ControlledForm;