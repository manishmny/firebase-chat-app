import React,{useState} from 'react';
import {FaSistrix} from 'react-icons/fa';
import { collection, query, where } from "firebase/firestore";
import { db } from '../firebase';

const Search = () => {

  const [userName, setUserName] = useState("");
  const [user, setUser] = useState(null);
  const [err, setErr] = useState(false);

  const handleSearch = () =>{
    const q = query(collection(db, "users"), where("displayName", "==" , userName));
  }

  const handleKey = e =>{
    e.code === "Enter" && handleSearch();
  }

  return (
    <>
      <div className='search'>
        <div className='searchForm'>
          <div className='inputField'>
          <FaSistrix /><input type="text" className='w-100 text-white' placeholder='serach'
          onChange={(e) => setUserName(e.target.value)}  onKeyDown={handleKey}
          />
          </div>
        
        </div>
        {/* <div className='chats'>
          <div className='userChat'>
            <img src={avtar} />
            <div className='userChatInfo'>
              <span>
                user
              </span>
            </div>
          </div>
        </div> */}
      </div>
      <hr></hr>
 

    </>
  )
}

export default Search