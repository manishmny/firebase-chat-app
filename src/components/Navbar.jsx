import React,{useContext} from 'react';
import avtar from '../assets/images/avtar.png';
import '../App.css';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { AuthContext } from './context/AuthContext';


const Navbar = () => {

  const currentUser = useContext(AuthContext);

  console.log(currentUser)

  return (
    <div className='navbar'>
      <span>Logo</span>
      <div className='d-flex align-items-center' style={{ gap: "5px" }}>
        <img className='avtar' src={currentUser.currentUser.photoURL} />
        <span>{currentUser.currentUser.displayName}</span>
        <button onClick={() => signOut(auth)} className='w-100 btn logoutBtn'>LogOut</button>
      </div>
    </div>
  )
}

export default Navbar