import { useState } from 'react'

export default function Dropdown({ onClickDropDown }){
    
    const [selected, setSelected] = useState('Education');
    
    const handleSelect = (value) => {
		const newValue = value.target.value;
    setSelected(newValue);
    onClickDropDown(newValue);
    };

return (
	<div> 
	<select value={selected} onChange={handleSelect}
	className="appearance-none cursor-pointer bg-white border border-slate-300 hover:border-slate-400 text-slate-800 font-semibold px-5 py-2.5 pr-10 rounded-xl shadow-sm hover:shadow transition-all focus:outline-none focus:ring-2 focus:ring-pink-500/50"
	>
	<option value="education">Education</option>
	<option value="projects">Projects</option>
	</select>

	
	</div>

	

);
}