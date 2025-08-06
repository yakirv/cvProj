import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { DataProvider } from './contexts/DataContext.jsx'
import './index.css'
import App from './App.jsx'
import GenerlInformation from './components/GenerlInformation.jsx'
import EducationInfo from './components/EducationInfo.jsx'
import Preview from './components/Preview.jsx'
import ProfessionHist from './components/ProfessionHist.jsx'




createRoot(document.getElementById('root')).render(
  //<StrictMode>
    <DataProvider>
      <div id='app-root'>
        <div id='form-section'> 
           <GenerlInformation/>
           <EducationInfo/>
           <ProfessionHist/>
       </div>
       <Preview/>
    </div>
</DataProvider>
  //</StrictMode>
)
