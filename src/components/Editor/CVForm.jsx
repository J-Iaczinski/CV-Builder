import { PersonalInfo } from "./PersonalInfo";
import { EducacionalInfo } from "./EducacionalInfo";

export function CVForm({
  onInputChange,
  addEducationForm,
  education,
  handleEducacionalChange,
  deleteEducacionalForm,
}) {
  return (
    <>
      <PersonalInfo onInputChange={onInputChange} />
      <EducacionalInfo
        addEducationForm={addEducationForm}
        education={education}
        handleEducacionalChange={handleEducacionalChange}
        deleteEducacionalForm={deleteEducacionalForm}
      />
    </>
  );
}
