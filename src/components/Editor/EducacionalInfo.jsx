import { Button } from './Button';

export function EducacionalInfo({
  handleEducationAdd,
  education,
  handleEducacionalChange,
}) {
  return (
    <>
      {/* First Name */}
      <h1>Education</h1>

      <Button
        onClick={handleEducationAdd}
        className="btn-educ"
        text={'Add Educacional Experience'}
      />
      {education.map((education) => (
        <AddEducationInfo
          key={education.id}
          education={education}
          handleEducacionalChange={handleEducacionalChange}
        />
      ))}
    </>
  );
}

export function AddEducationInfo({ education, handleEducacionalChange }) {
  return (
    <>
      <div className="card">
        {/* College */}
        <div className="input">
          <label htmlFor="course">Title of Study: </label>
          <input
            id="course"
            name="course"
            type="text"
            placeholder="Electrical Engineering"
            value={education.course}
            onChange={(e) => handleEducacionalChange(e, education.id)}
          />
        </div>
        {/* Institute */}
        <div className="input">
          <label htmlFor="instituteName">Institute Name: </label>
          <input
            id="instituteName"
            name="school"
            type="text"
            placeholder="Federal University of Santa Catarina"
            value={education.school}
            onChange={(e) => handleEducacionalChange(e, education.id)}
          />
        </div>
        {/* Date of Study */}
        <div className="input">
          <label htmlFor="dateStudy">Date: </label>
          <input
            id="dateStudy"
            name="date"
            type="date"
            placeholder=""
            value={education.date}
            onChange={(e) => handleEducacionalChange(e, education.id)}
          />
        </div>
      </div>
    </>
  );
}
