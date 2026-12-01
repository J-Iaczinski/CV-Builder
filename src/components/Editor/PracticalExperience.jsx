import { Button } from "./Button";

export function PraticalExp({
  deleteSection,
  handleSectionChange,
  experience,
  addSection,
}) {
  return (
    <>
      <h2>Experience</h2>

      <Button
        onClick={() => addSection("experience")}
        className="btn-educ"
        text={"Add Job Experience"}
      />
      {experience.map((experience) => (
        <AddExperienceInfo
          key={experience.id}
          experience={experience}
          handleSectionChange={handleSectionChange}
          deleteSection={deleteSection}
        />
      ))}
    </>
  );
}

export function AddExperienceInfo({
  experience,
  handleSectionChange,
  deleteSection,
}) {
  return (
    <>
      <div className="card">
        {/* Institute */}
        {experience.company && (
          <div className="card-title">{experience.company}</div>
        )}
        <div className="input">
          <label htmlFor="position">Position Title: </label>
          <input
            id="position"
            name="position"
            type="text"
            placeholder=""
            value={experience.position}
            onChange={(e) =>
              handleSectionChange("experience", e, experience.id)
            }
          />
        </div>

        <div className="input header-input">
          <div>
            <label htmlFor="company">Company Name: </label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder=""
              value={experience.company}
              onChange={(e) =>
                handleSectionChange("experience", e, experience.id)
              }
            />
          </div>
        </div>
        {/* Date of Study */}
        <div className="input">
          <label htmlFor="resp">Main Responsibilities: </label>
          <textarea
            id="resp"
            name="resp"
            type="text"
            rows={4}
            maxLength={400}
            placeholder=""
            value={experience.resp}
            onChange={(e) =>
              handleSectionChange("experience", e, experience.id)
            }
          />
        </div>
        <div className="input row">
          <div>
            <label htmlFor="startDate">Start Date: </label>
            <input
              id="startDate"
              name="startDate"
              type="month"
              placeholder=""
              value={experience.startDate}
              onChange={(e) =>
                handleSectionChange("experience", e, experience.id)
              }
            />
          </div>
          <div>
            <label htmlFor="endDate">End Date: </label>
            <input
              id="endDate"
              name="endDate"
              type="month"
              placeholder=""
              value={experience.endDate}
              onChange={(e) =>
                handleSectionChange("experience", e, experience.id)
              }
            />
          </div>
        </div>
        <Button
          onClick={() => deleteSection("experience", experience.id)}
          className="btn-delete"
          text={"Delete"}
        />
      </div>
    </>
  );
}
