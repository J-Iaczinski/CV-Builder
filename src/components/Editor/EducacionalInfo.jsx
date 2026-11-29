import { Button } from "./Button";

export function EducacionalInfo({
  addSection,
  education,
  handleSectionChange,
  deleteSection,
}) {
  return (
    <>
      <h2>Education</h2>

      <Button
        onClick={() => addSection("education")}
        className="btn-educ"
        text={"Add Educacional Experience"}
      />
      {education.map((education) => (
        <AddEducationInfo
          key={education.id}
          education={education}
          handleSectionChange={handleSectionChange}
          deleteSection={deleteSection}
        />
      ))}
    </>
  );
}

export function AddEducationInfo({
  education,

  deleteSection,
  handleSectionChange,
}) {
  return (
    <>
      <div className="card">
        {/* College */}
        <div className="input header-input">
          <Button
            onClick={() => deleteSection("education", education.id)}
            className="btn-delete"
            text={"Delete"}
          />
          <div>
            <label htmlFor="course">Title of Study: </label>
            <input
              id="course"
              name="course"
              type="text"
              placeholder="Electrical Engineering"
              value={education.course}
              onChange={(e) =>
                handleSectionChange("education", e, education.id)
              }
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
            onChange={(e) => handleSectionChange("education", e, education.id)}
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
            onChange={(e) => handleSectionChange("education", e, education.id)}
          />
        </div>
      </div>
    </>
  );
}
