import { useState } from 'react';
import { CVForm } from './components/Editor/CVForm';
import { CVResume } from './components/Resume/CVResume';

import './styles/layout.css';
import initialResumeData from './data/initialResumeData';

function App() {
  const [resume, setResume] = useState(initialResumeData);

  const handleEducationAdd = () => {
    setResume((prevResume) => ({
      ...prevResume,
      education: [
        ...prevResume.education,
        {
          id: crypto.randomUUID(),
          school: '',
          course: '',
          date: '',
        },
      ],
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setResume((prev) => ({
      ...prev,
      personalInfo: { ...resume.personalInfo, [name]: value },
    }));
  };

  const handleEducacionalChange = (e, id) => {
    const { name, value } = e.target;

    setResume((prev) => ({
      ...prev,
      education: prev.education.map((item) =>
        item.id === id ? { ...item, [name]: value } : item,
      ),
    }));
  };

  return (
    <>
      <header>
        <div>CV Builder</div>
        <div>Donwload PDF</div>
      </header>

      <main className="main-container">
        <div className="editor">
          <CVForm
            onInputChange={handleInputChange}
            handleEducationAdd={handleEducationAdd}
            education={resume.education}
            handleEducacionalChange={handleEducacionalChange}
          />
        </div>
        <div className="resume">
          <CVResume resume={resume} />
        </div>
      </main>
    </>
  );
}

export default App;
