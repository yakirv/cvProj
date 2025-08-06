import React from "react"
import { useData } from "../hooks/useData";
import mailIcon from "../assets/alternate_email.png"
import phoneIcon from "../assets/call.png"

export default function Preview()
{
const { generalData, educationData, professionHistory } = useData();


         function GeneralInfo() 
        {
             if (generalData) 
            {
                return(
                <div id="general-info-pr" >
                    <h2>{generalData.fullName}</h2>
                    <div id="contact-info">
                        <div id="mail-container">
                            <img src={mailIcon} alt="" />
                            <p>{generalData.email}</p>
                        </div>
                        <div className="seperator"></div>
                        <div id="phone-container">
                            <img src={phoneIcon} alt="" />
                            <p>{generalData.phone}</p>
                        </div>
                    </div>
                    
                </div>
                )
            }

         }

         function EducationInfo()
         {
           if (educationData && educationData.length > 0) 
           {
             return(
               <div id="education-pr" >
                 <h2 className="pr-data-header">Education</h2>
                 <div className="cards-container">
                 {educationData.map((edu, idx) => (
                   <div key={idx} className="pr-data-container">
                     <h4>{edu.school}</h4>
                     <p>{edu.studyTitle}</p>
                     <p id="study-period" className="time-period">{edu.yearStart} - {edu.yearEnd}</p>
                   </div>
                 ))}
                 </div>
               </div>
             )
           }
         }
         function ProfessionInfo()
         {
            if (professionHistory && professionHistory.length > 0) 
            {
                
                return(
           
                <div id="profession-pr" >
                    <h2  className="pr-data-header">Professional Experiance</h2>
                   <div className="cards-container">
                      {professionHistory.map((pro, idx) => (
                   <div key={idx} className="pr-data-container">
                     <h4>{pro.company}</h4>
                     <p>{pro.positionTitle}</p>
                        <p>{pro.jobInfo}</p>
                        <div id="profession-period" className="time-period">
                            <p>{pro.startDate} - {pro.endDate}</p>
                        </div>  
                   </div>
                 ))}
                        
                       </div>
    
                    </div>
             
                )
            }
         }
    

    return(
        <div id="cv-preview" >
            <h1>CV Preview</h1>
            <GeneralInfo/>
            <EducationInfo/>
            <ProfessionInfo/>
           </div>

    )
}