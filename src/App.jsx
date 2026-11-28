import { useState } from 'react';
import { CVForm } from './components/Editor/CVForm';
import { CVResume } from './components/Resume/CVResume';

import './styles/layout.css';
import initialResumeData from './data/initialResumeData';

function App() {
  const [resume, setResume] = useState(initialResumeData);
  // const [addEducation, setAddEducation] = useState(initialResumeData);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setResume({
      ...resume,
      personalInfo: { ...resume.personalInfo, [name]: value },
    });
  };

  return (
    <>
      <header>
        <div>CV Builder</div>
        <div>Donwload PDF</div>
      </header>

      <main className="main-container">
        <div className="editor">
          <CVForm onInputChange={handleInputChange} />
        </div>
        <div className="resume">
          <CVResume resume={resume} />
        </div>
      </main>
    </>
  );
}

export default App;
