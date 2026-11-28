import { Button } from "./Button";

export function EducacionalInfo({
  addEducationForm,
  education,
  handleEducacionalChange,
  deleteEducacionalForm,
}) {
  return (
    <>
      {/* First Name */}
      <h1>Education</h1>

      <Button
        onClick={addEducationForm}
        className="btn-educ"
        text={"Add Educacional Experience"}
      />
      {education.map((education) => (
        <AddEducationInfo
          key={education.id}
          education={education}
          handleEducacionalChange={handleEducacionalChange}
          deleteEducacionalForm={deleteEducacionalForm}
        />
      ))}
    </>
  );
}

export function AddEducationInfo({
  education,
  handleEducacionalChange,
  deleteEducacionalForm,
}) {
  return (
    <>
      <div className="card">
        {/* College */}
        <div className="input header-input">
          <button onClick={() => deleteEducacionalForm(education.id)}>
            DELETE
          </button>
          <div>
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
