import { useState } from 'react'
import Image from './Image.jsx';
import Dropdown from './Dropdown';
import ProfileEdu from './ProfileEdu.jsx';
import { useLocation } from 'react-router-dom';

function Template() {
  const [state, setState] = useState('education')
  const location = useLocation();
  const form_data = location.state || {};

  const {
    name = 'Disha Jagetia',
    yearofstudy = "TY",
    sapid = "40721240002",
    imageUrl
  } = form_data

  return (
    <>
      <div className="mb-10 flex items-center justify-center rounded-lg shadow-2xl shadow-black-500/50">
        
        
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={name} 
            className="mt-20 h-24 w-24 rounded-full object-cover border-2 border-pink-500 shadow-md shrink-0"
          />
        ) : (
          <div className="h-24 w-24 rounded-full bg-pink-100 border-2 border-pink-300 flex items-center justify-center text-pink-600 font-bold text-2xl shrink-0">
            {name.charAt(0).toUpperCase()}
          </div>
        )}


        <div className="mt-20 p-5 h-25 w-48 rounded-lg shadow-2xl shadow-pink-500/50">
        <h1 className="font-bold">{name}</h1>
        <p>{yearofstudy}</p>
        <p>{sapid}</p>
        </div>
         </div>
         <div className='flex align-center justify-center'>
          <Dropdown onClickDropDown={setState} />
          </div>
          <div className='flex align-center justify-center'>
          <ProfileEdu isEducationSelected={state === 'education'} formData={form_data} />
         </div>
     
    </>
  )
}

export default Template