import React from 'react';
import avtar from '../assets/images/avtar.png';
import { FaUserPlus, FaEllipsisH, FaVideo } from 'react-icons/fa'
import Messages from './Messages';
import Input from './Input';


const Chat = () => {
  return (
    <div className='chat'>
      <div className='chatInfo'>
        <span>user</span>
        <div className='chatIcon'>
          <FaVideo />
          <FaUserPlus />
          <FaEllipsisH />
        </div>
       
      </div>
      <Messages />
      <Input />
    </div>
  )
}

export default Chat