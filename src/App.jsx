import { useState } from "react";
import { CVForm } from "./components/Editor/CVForm";
import { CVResume } from "./components/Resume/CVResume";

import "./styles/layout.css";
import initialResumeData, { emptyEntries } from "./data/initialResumeData";

function App() {
  const [resume, setResume] = useState(initialResumeData);

  // General Function that adds a Section using the emptyEntries array
  const addSection = (section) => {
    setResume((prev) => ({
      ...prev,
      [section]: [
        ...prev[section],
        { id: crypto.randomUUID(), ...emptyEntries[section] },
      ],
    }));
  };

  // General Function that delete a Section using the emptyEntries array
  const deleteSection = (section, id) => {
    setResume((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== id),
    }));
  };

  //This function handle the Personal Info input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setResume((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [name]: value },
    }));
  };

  const handleSectionChange = (section, e, id) => {
    const { name, value } = e.target;

    setResume((prev) => ({
      ...prev,
      [section]: prev[section].map((item) =>
        item.id === id ? { ...item, [name]: value } : item,
      ),
    }));
  };

  // This function handle the Educacional Input Changes
  const handleEducacionalChange = (e, id) => {
    const { name, value } = e.target;

    setResume((prev) => ({
      ...prev,
      education: prev.education.map((item) =>
        item.id === id ? { ...item, [name]: value } : item,
      ),
    }));
  };

  const handleExperienceChange = (e, id) => {
    const { name, value } = e.target;

    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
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
            addSection={addSection}
            deleteSection={deleteSection}
            education={resume.education}
            handleSectionChange={handleSectionChange}
            experience={resume.experience}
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
