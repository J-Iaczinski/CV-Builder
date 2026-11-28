import { PersonalInfo } from './PersonalInfo';
import { EducacionalInfo } from './EducacionalInfo';

export function CVForm({ onInputChange }) {
  return (
    <>
      <PersonalInfo onInputChange={onInputChange} />
      <EducacionalInfo />
    </>
  );
}
