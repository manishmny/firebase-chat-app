import React, { memo, useState } from 'react';
import './Register.css';
import avtar from '../assets/images/avtar.png';
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, storage, db } from "../firebase";
import {ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { doc, setDoc } from "firebase/firestore"; 
import { useNavigate, Link } from 'react-router-dom';


const Register = () => {

  const [err, setErr] = useState(false)

  const navigate = useNavigate();


  const handleSubmit = async (e) =>{
    e.preventDefault();

    const displayName = e.target[0].value;
    const email = e.target[1].value;
    const password = e.target[2].value;
    const file = e.target[3].files[0];

 try{


  const res = await createUserWithEmailAndPassword(auth, email, password);
  const storageRef = ref(storage, displayName);
  const uploadTask = uploadBytesResumable(storageRef, file);


  uploadTask.on((err) =>{
    setErr(true)
  },
  ()=>{
    getDownloadURL(uploadTask.snapshot.ref).then( async(downloadURL) => {
     await updateProfile(res.user,{
      displayName,
      photoURL: downloadURL,
     });
     await setDoc(doc(db, "users", res.user.uid),{
      uid: res.user.uid,
      displayName,
      email,
      photoURL: downloadURL,
    });

    await setDoc(doc(db, "userChats", res.user.uid),{});
    navigate("/")
    });
  }
  );

}catch(err){
  setErr(true)
};

}

 
  return (
    <>
    <div className="formContainer">
        <div className='formWrapper align-items-center'>
            <span>logo</span>
            <span>Register</span>

            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Please enter username' />
                <input type="email" placeholder='Please enter email' />
                <input type="password" placeholder='Please enter password' />
                <input style={{display : "none"}} type="file" id="file"/>
                <label htmlFor='file' className='d-flex align-items-center'>
                    <img className='avtar' src={avtar} /><p style={{fontSize : '10px', margin : '0px'}}>choose your profile pic</p>
                </label>
                <button className='btn btn-success'>Sign up</button>
            </form>
            <p>You do have an Account? <Link to="/login">Login</Link></p>
        </div>
    </div>
    </>
  )
}

export default memo(Register)