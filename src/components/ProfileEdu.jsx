export default function ProfileEdu({ isEducationSelected, formData = {} }) {
  
    
  
    if (isEducationSelected) {
    return(
        <>
        <div className="mt-6 rounded-xl ">
        <table className="border">
        
        <thead>
            <tr>
            <th >Level</th>
            <th>Institution</th>
            <th>Grade</th>
            </tr>
        </thead>
        
        
        <tbody className="border"> 
            <tr className="border">
            <td className="p-2 border border">{formData.course}</td>
            <td className="p-2 border">{formData.college}</td>
            <td className="p-2 border" >{formData.degreeGrade}</td>
            </tr > 
            <tr className="border"> 
            <td className="p-2 border">HSC</td>
            <td className="p-2 border">{formData.junior_college}</td>
            <td className="p-2 border">{formData.hscGrade}</td>
            </tr>
            <tr className="border">
            <td className="p-2 border">SSC</td>
            <td className="p-2 border">{formData.school}</td>
            <td className="p-2 border">{formData.sscGrade}</td>
            </tr>
        </tbody>
        </table>
        </div>
        </>
    );
  }
  return (
    <>
            
        <table className="border">
        
            <thead className="border">
                <tr>
                <th>Project Name</th>
                <th>Project Details</th>
                </tr>
            </thead>
            
        
        <tbody>
            <tr>
            <td className="p-2 border">{formData.project1_name}</td>
            <td className="p-2 border">{formData.project1_details}</td>
            </tr>
            <tr>
            <td className="p-2 border">{formData.project2_name}</td>
            <td className="p-2 border">{formData.project2_details}</td>
            </tr>
        </tbody>
        </table>
    </>
  );

}

