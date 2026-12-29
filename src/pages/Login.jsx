import React, { memo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase';

const Login = () => {

  const [err, setErr] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) =>{
    e.preventDefault();


    const email = e.target[0].value;
    const password = e.target[1].value;

 try{
  await signInWithEmailAndPassword(auth, email, password);
  navigate("/");


}catch(err){
  setErr(true)
};

}


  return (
    <div className="formContainer">
    <div className='formWrapper align-items-center'>
        <span>logo</span>
        <span>Login</span>

        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='Please enter username' />
           
            <input type="password" placeholder='Please enter password' />
            
            <button className='btn btn-success'>Login</button>
        </form>
        <p>Don't have an Account? <Link to="/register">Sign Up</Link></p>
    </div>
</div>
  )
}

export default memo(Login)