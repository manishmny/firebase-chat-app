import React from 'react';
import avtar from '../assets/images/avtar.png';
import dummy from '../assets/images/dummy.jpg';

const Message = () => {
  return (
    <>
    <div className='message'>
        <img src={avtar} />
        <div>
      <div className='msgcontent'> 
        <p className='m-0'> hellow</p>
       <span>time</span>
      </div>
      <div className='msgcontent'> 
        <img width="100px" height="100px" src={dummy} />
        <span>time</span>
      </div>
      </div>
    </div>

    {/* <div className='message ownerMsg'>
      <div className='msgcontent owner'> 
        <p className='m-0'> hellow</p>
       <span>time</span>
      </div>
    </div> */}
  </>
  )
}

export default Message