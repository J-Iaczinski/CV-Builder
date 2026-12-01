import { useState } from "react";
import { CVForm } from "./components/Editor/CVForm";

import "./styles/layout.css";
import initialResumeData, { emptyEntries } from "./data/initialResumeData";
import { CVResume } from "./components/Resume/CVResume";

import { PDFDownloadLink } from "@react-pdf/renderer";

import { CVDocument } from "./components/Resume/CVDocument";
import { Footer } from "./components/Footer/Footer";

function App() {
  //
  const [resume, setResume] = useState(initialResumeData);

  // General Function that adds an section using emptyEntrie obj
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

  //General Function that handles the Change on input of the Added Sections
  const handleSectionChange = (section, e, id) => {
    const { name, value } = e.target;

    setResume((prev) => ({
      ...prev,
      [section]: prev[section].map((item) =>
        item.id === id ? { ...item, [name]: value } : item,
      ),
    }));
  };

  return (
    <>
      <div className="container">
        <header>
          <div>CV Builder</div>
          <PDFDownloadLink
            document={<CVDocument resume={resume} />}
            fileName="curriculum.pdf"
            className="btn-sucess"
          >
            {({ loading, error }) => {
              if (loading) return "Generating PDF...";
              if (error) return "Error Generating PDF";

              return "Download PDF";
            }}
          </PDFDownloadLink>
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
          <div className="resume-bg">
            <CVResume resume={resume} />
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}

export default App;
