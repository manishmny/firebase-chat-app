import React from 'react'
import { FaRegPaperPlane, FaPaperclip, FaImage } from 'react-icons/fa'

const Input = () => {
  return (
    <div className='input'>
      <input type="text" placeholder="Say hi.." />
      <div className='send'>
        <FaPaperclip color='lightgray' size='1.2rem' />
      <input type="file" id="file" style={{display : 'none'}} />
      <label className='m-0' htmlFor="file">
      <FaImage color='lightgray' size='1.2rem' />
      </label>

      <button className='btn sendBtn'><FaRegPaperPlane size='1.2rem' /></button>
      </div>
      
    </div>
  )
}

export default Input