import { PersonalInfo } from './PersonalInfo';
import { EducacionalInfo } from './EducacionalInfo';

export function CVForm({
  onInputChange,
  handleEducationAdd,
  education,
  handleEducacionalChange,
}) {
  return (
    <>
      <PersonalInfo onInputChange={onInputChange} />
      <EducacionalInfo
        handleEducationAdd={handleEducationAdd}
        education={education}
        handleEducacionalChange={handleEducacionalChange}
      />
    </>
  );
}
