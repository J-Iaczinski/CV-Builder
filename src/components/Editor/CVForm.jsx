import { PersonalInfo } from "./PersonalInfo";
import { EducacionalInfo } from "./EducacionalInfo";
import { PraticalExp } from "./PracticalExperience";

export function CVForm({
  onInputChange,

  addSection,
  deleteSection,
  education,
  handleSectionChange,
  experience,
}) {
  return (
    <>
      <PersonalInfo onInputChange={onInputChange} />
      <PraticalExp
        addSection={addSection}
        deleteSection={deleteSection}
        handleSectionChange={handleSectionChange}
        experience={experience}
      />
      <EducacionalInfo
        addSection={addSection}
        education={education}
        handleSectionChange={handleSectionChange}
        deleteSection={deleteSection}
      />
    </>
  );
}
