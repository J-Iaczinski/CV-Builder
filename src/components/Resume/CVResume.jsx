export function CVResume({ resume }) {
  return (
    <>
      <div>{resume.personalInfo.firstName}</div>
      <div>{resume.personalInfo.lastName}</div>
    </>
  );
}
