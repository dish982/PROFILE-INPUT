import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Form() {

  const navigate = useNavigate()
  const location = useLocation();
  const previousData = location.state || {};

  const initialState = {
    name : "",
    yearofstudy: "",
    sapid: "",
    imageUrl: ""
  };

  const [FormData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    const {name, type, files, value} = e.target;

    if (type === 'file' && files[0]){
        setFormData({ ...FormData, imageUrl: URL.createObjectURL(files[0]) });
    } else {
        setFormData({ ...FormData, [name]: value});
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/next', {state: FormData});
    
  }



 return (
	<>
	<form onSubmit={handleSubmit} className="m-6 max-w-md mx-auto">
    <div className='w-full p-6 bg-white rounded-lg shadow-2xl shadow-black/20'>
		<div className=" flex flex-col ">
        <h1><b>Make your own portfolio</b></h1>
			
            <label> Name: </label>
			<input 
        type="text"
        name="name"
        value={FormData.name}
        placeholder='Disha Jagetia'
        onChange={handleChange} 
        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        required
        />
			
            <label> Year of study </label>
			<input 
        type="text"
        name="yearofstudy"
        value={FormData.yearofstudy}
        placeholder='TY'
        onChange={handleChange} 
        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        required
        />
			
            <label> SAP ID: </label>
			<input 
        type="text"
        name="sapid"
        value={FormData.sapid}
        placeholder='40721240002'
        onChange={handleChange} 
        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        required
        maxLength={11}
        />
			<label> Upload your image </label>
			<input 
        type="file"
        name="image"
        onChange={handleChange} 
        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />

      <button type='submit' className='w-full bg-red-100 rounded-lg p-2 mt-2 hover:bg-gray-100'>Next</button>
		</div>

    </div>
  </form>

	</>
 );
    
}
