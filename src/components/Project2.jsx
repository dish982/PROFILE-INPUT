import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function Form() {

  const navigate = useNavigate()
    const location = useLocation();
  const previousData = location.state || {};

  const initialState = {
    project2_name: "",
    project2_details: "",
  }
  const [project2Data, setFormData] = useState(initialState);

  const handleChange = (e) => {
    setFormData({...project2Data, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedFormdata = { ...previousData, ...project2Data };
    navigate('/submission', {state: updatedFormdata});
  }

 return (
	<>
	<form onSubmit={handleSubmit} className="m-6 max-w-md mx-auto">
    <div className='w-full p-6 bg-white rounded-lg shadow-2xl shadow-black/20'>
		<div className=" flex flex-col ">
        <h1><b>Enter your project details</b></h1>
			
            <label> Project 2 Name:  </label>
			<input 
        type="text"
        name="project2_name"
        value={FormData.project2_name}
        placeholder='To-Do App'
        onChange={handleChange} 
        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
			
            <label> Project 2 Details: </label>
			<textarea
        name="project2_details"
        value={FormData.project2_details}
        placeholder='CRUD Based...'
        onChange={handleChange} 
        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
			
        
      <button type='submit' className='w-full bg-red-100 rounded-lg p-2 mt-2 hover:bg-gray-100'>Submit</button>
		</div>

    </div>
  </form>

	</>
 );
    
}
