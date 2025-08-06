import CustomInput from "./CustomInput";
import { useData } from "../hooks/useData";
import professionIcon from "../assets/business_center.png";


export default function ProfessionHist() {
    const { professionHistory, sendProfessionData } = useData();
    const emptyForm = { company: "Google", positionTitle: "CEO", jobInfo: "search for people", startDate: "1995", endDate: "2010" };


    function handleAdd() {
        sendProfessionData([...professionHistory, { ...emptyForm }]);
    }

    function handleChange(e, id, idx) {
        const updated = professionHistory.map((entry, i) =>
            i === idx ? { ...entry, [id]: e.target.value } : entry
        );
        sendProfessionData(updated);
    }

    function handleDelete(idx) {
        if (professionHistory.length > 1) {
            const updated = professionHistory.filter((_, i) => i !== idx);
            sendProfessionData(updated);
        }
    }

    return (
        <div id="professionHistory" className="info-section">
            <div className="section-header">
                <img src={professionIcon} alt="" />
                <h2>Professional Experience</h2>
            </div>
            {professionHistory.map((form, idx) => (
                <div key={idx} className="profession-form">
                    <label htmlFor={`company-${idx}`}>Company</label>
                    <CustomInput id="company" value={form.company} onChange={(e, id) => handleChange(e, id, idx)} />
                    <label htmlFor={`positionTitle-${idx}`}>Position Title</label>
                    <CustomInput id="positionTitle" value={form.positionTitle} onChange={(e, id) => handleChange(e, id, idx)} />
                    <label htmlFor={`jobInfo-${idx}`}>Key Responsibilities</label>
                    <CustomInput id="jobInfo" value={form.jobInfo} onChange={(e, id) => handleChange(e, id, idx)} />
                    <label htmlFor={`startDate-${idx}`}>Start Date</label>
                    <CustomInput id="startDate" value={form.startDate} onChange={(e, id) => handleChange(e, id, idx)} />
                    <label htmlFor={`endDate-${idx}`}>End Date</label>
                    <CustomInput id="endDate" value={form.endDate} onChange={(e, id) => handleChange(e, id, idx)} />
                    {professionHistory.length > 1 && (
                        <button type="button" onClick={() => handleDelete(idx)} className="delete-btn">
                            Delete
                        </button>
                    )}
                </div>
            ))}
            <button type="button" onClick={handleAdd}>Add</button>
        </div>
    );
}