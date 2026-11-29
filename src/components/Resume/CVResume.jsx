import "./CVResume.css";

export function CVResume({ resume }) {
  const { personalInfo, education, experience } = resume;
  const { firstName, lastName, email, phone, age, address } = personalInfo;

  return (
    <>
      <section className="title-div">
        {firstName || lastName ? (
          <p className="title">
            {firstName} {lastName}
          </p>
        ) : (
          <p className="title">Your Name</p>
        )}
      </section>
      <section className="personal-info">
        <div className="email">{email}</div>
        <div className="phone">{phone}</div>
        <div className="age">{age}</div>
      </section>
      <section>
        <div className="address">{address}</div>
      </section>

      <hr className="solid"></hr>

      {education.length > 0 && (
        <section>
          <p className="subtitle">Education</p>
          <hr className="solid-sub"></hr>

          {education.map((item) => (
            <div key={item.id}>
              <p>{item.course}</p>
              <p>{item.school}</p>
              <p>{item.date}</p>
            </div>
          ))}
        </section>
      )}

      {experience.length > 0 && (
        <section>
          <p className="subtitle">Experience</p>
          <hr className="solid-sub"></hr>

          {experience.map((item) => (
            <div key={item.id}>
              <p>{item.company}</p>
              <p>{item.position}</p>
              <p>{item.resp}</p>

              {(item.startDate || item.endDate) && (
                <p>
                  {item.startDate} - {item.endDate}
                </p>
              )}
            </div>
          ))}
        </section>
      )}
      <section className="personal-info"></section>
      <section></section>
    </>
  );
}
