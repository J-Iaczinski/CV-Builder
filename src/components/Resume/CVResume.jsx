export function CVResume({ resume }) {
  return (
    <>
      <div>{resume.personalInfo.firstName}</div>
      <div>{resume.personalInfo.lastName}</div>

      {resume.education.map((education) => {
        return (
          <>
            <p>{education.course}</p>
            <p>{education.school}</p>
            <p>{education.date}</p>
          </>
        );
      })}
    </>
  );
}
