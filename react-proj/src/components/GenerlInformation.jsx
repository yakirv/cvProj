import CustomInput from "./CustomInput"
import { useData } from "../hooks/useData";
import personIcon from "../assets/person.png"

export default function GenerlInformation ()
{
    const { generalData, sendGeneralData } = useData();
    const emptyForm = {fullName: "Harry Potter", email:"jk25@gmail.com", phone:"0505050550"}


    function handleChange(e, id) {
        sendGeneralData({
            ...generalData,
            [id]: e.target.value
        });
    }
  
    return (
        <div id="general-info" className="info-section">
            <div className="section-header">
                <img src={personIcon} alt="" />
                <h2>Personal Information</h2>
            </div>
            <label htmlFor="fullName">Full Name: </label>
            <CustomInput id='fullName' value={generalData.fullName} onChange={handleChange} />
            <label htmlFor="email">Email: </label>
            <CustomInput id='email' value={generalData.email} onChange={handleChange} />
            <label htmlFor="phone">Phone: </label>
            <CustomInput id='phone' value={generalData.phone} onChange={handleChange} />
        </div>
    );
}