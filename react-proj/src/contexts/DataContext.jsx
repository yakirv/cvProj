import React, { createContext, useState } from 'react';

// Create the context
export const DataContext = createContext();

// Context Provider component
export const DataProvider = ({ children }) => {
  const [generalData, setGeneralData] = useState({ fullName: "Harry Potter", email: "jk25@gmail.com", phone: "0505050550" });
  const [educationData, setEducationData] = useState([{ school: "Hogwarts", studyTitle: "Dark Magic", yearStart: "2020", yearEnd: "2024" }]); // Initialize with one entry
  const [professionHistory, setProfessionData] = useState([{ company: "Google", positionTitle: "CEO", jobInfo: "search for people", startDate: "1995", endDate: "2010" }]); // Initialize with one entry

  const sendGeneralData = (data) => setGeneralData(data);
  const sendEducationData = (data) => setEducationData(data);
  const sendProfessionData = (data) => setProfessionData(data);

  const contextValue = {
    generalData,
    educationData,
    professionHistory,
    sendGeneralData,
    sendEducationData,
    sendProfessionData
  };

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
};