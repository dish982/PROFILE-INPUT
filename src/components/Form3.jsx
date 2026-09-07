import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function Form() {

  const navigate = useNavigate()
    const location = useLocation();
  const previousData = location.state || {};

  const initialState = {
    junior_college: "",
    hscGrade: "",
  }
  const [form3Data, setFormData] = useState(initialState);

  const handleChange = (e) => {
    setFormData({...form3Data, [e.target.name]: e.target.value});
  };

    const handleSubmit = (e) => {
    e.preventDefault();
    const updatedFormdata = { ...previousData, ...form3Data };
    navigate('/ssc', {state: updatedFormdata});
  }

 return (
	<>
	<form onSubmit={handleSubmit} className="m-6 max-w-md mx-auto">
    <div className='w-full p-6 bg-white rounded-lg shadow-2xl shadow-black/20'>
		<div className=" flex flex-col ">
        <h1><b>Enter your 12th educational details</b></h1>
			
            <label> Junior College </label>
			<input 
        type="text"
        name="junior_college"
        value={form3Data.junior_college}
        placeholder='Mithibai College'
        onChange={handleChange} 
        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
			
            <label> Grade: </label>
			<input 
        type="text"
        name="hscGrade"
        value={form3Data.hscGrade}
        placeholder='86.5%'
        onChange={handleChange} 
        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
			
        
      <button type='submit' className='w-full bg-red-100 rounded-lg p-2 mt-2 hover:bg-gray-100'>Next</button>
		</div>

    </div>
  </form>

	</>
 );
    
}
