import React from 'react';
import avtar from '../assets/images/avtar.png';
const Chats = () => {
  return (
    <>
    <div className='chats'>
      <div className='userChat'>
        <img src={avtar} />
        <div className='userChatInfo'>
          <span>
                user
          </span>
        </div>
      </div>
    </div>
    
    </>
  )
}

export default Chats