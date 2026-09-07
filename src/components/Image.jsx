import profileimg2 from '../assets/react.svg';

export default function Image() {
 return (

    <img 
        className="h-50 w-50 rounded-full m-10" 
        src={profileimg2}
        alt="image" 
        width={100} 
        height={100} 
    />
 );
    
}