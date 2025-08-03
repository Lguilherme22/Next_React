
type Props ={
    label: string;
Onclick : () => void;
    }

export const CustomButton = ({label, Onclick}: Props) => {

  

return (

<button onClick={Onclick} className="p-3 text-white bg-blue-500 rounded-md">{label}</button>

);
    
}