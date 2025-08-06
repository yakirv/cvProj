import CustomInput from "./CustomInput";
import { useData } from "../hooks/useData";
import educationIcon from "../assets/book_2.png";
import deleteIcon  from "../assets/delete.png"


export default function EducationInfo() {
    const { educationData, sendEducationData } = useData();
const emptyForm = { school: "Hogwarts", studyTitle: "Dark Magic", yearStart: "2020", yearEnd: "2024" };

    // Add a new blank education entry
    function handleAdd() {
        sendEducationData([...educationData, { ...emptyForm }]);
    }

    // Update a specific entry in the array
    function handleChange(e, id, idx) {
        const updated = educationData.map((entry, i) =>
            i === idx ? { ...entry, [id]: e.target.value } : entry
        );
        sendEducationData(updated);
    }

    // Remove an entry from the array (prevent deletion if only one entry remains)
    function handleDelete(idx) {
        if (educationData.length > 1) {
            const updated = educationData.filter((_, i) => i !== idx);
            sendEducationData(updated);
        }
    }

    return (
        <div id="education" className="info-section">
            <div className="section-header">
                <img src={educationIcon} alt="" />
                <h2>Education</h2>
            </div>
            {educationData.map((form, idx) => (
                <div key={idx} className="education-form">
                    <label htmlFor={`school-${idx}`}>School</label>
                    <CustomInput id="school" value={form.school} onChange={(e, id) => handleChange(e, id, idx)} />
                    <label htmlFor={`studyTitle-${idx}`}>Study Title</label>
                    <CustomInput id="studyTitle" value={form.studyTitle} onChange={(e, id) => handleChange(e, id, idx)} />
                    <label htmlFor={`yearStart-${idx}`}>Year Start</label>
                    <CustomInput id="yearStart" value={form.yearStart} onChange={(e, id) => handleChange(e, id, idx)} />
                    <label htmlFor={`yearEnd-${idx}`}>Year End</label>
                    <CustomInput id="yearEnd" value={form.yearEnd} onChange={(e, id) => handleChange(e, id, idx)} />
                    {educationData.length > 1 && (
                        <button type="button" onClick={() => handleDelete(idx)} className="delete-btn">
                            <img src={deleteIcon} alt="" />
                        </button>
                    )}
                </div>
            ))}
            <button type="button" onClick={handleAdd}>Add</button>
        </div>
    );
}