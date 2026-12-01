import { useEffect, useRef, useState } from "react";
import "./CVResume.css";

const PAPER_WIDTH = 794;
const PAPER_HEIGHT = 1123;

const formatMonth = (value) => {
  if (!value) return "";
  const [year, month] = value.split("-");
  return new Date(year, month - 1).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
};

export function CVResume({ resume }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const container = containerRef.current;

    const updateScale = () => {
      const availableWidth = container.clientWidth;

      const newScale = Math.min(1, availableWidth / PAPER_WIDTH);

      setScale(newScale);
    };

    const observer = new ResizeObserver(updateScale);

    observer.observe(container);
    updateScale();

    return () => observer.disconnect();
  }, []);

  const { personalInfo, education, experience } = resume;
  const { firstName, email, phone, age, address, desc } = personalInfo;

  return (
    <div className="paper-container" ref={containerRef}>
      <div
        className="paper-scaler"
        style={{
          width: PAPER_WIDTH * scale,
          height: PAPER_HEIGHT * scale,
        }}
      >
        <div className="resume" style={{ transform: `scale(${scale})` }}>
          <div className="resume-header">
            <h1 className="name">{firstName || "Your Name"}</h1>

            <div className="contact">
              {phone && <span>{phone}</span>}
              {email && <span>{email}</span>}
              {address && <span>{address}</span>}
              {age && <span>{age} years old</span>}
            </div>
          </div>

          {desc && (
            <section className="resume-section">
              <h2 className="subtitle">Professional Summary</h2>
              <p className="text">{desc}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="resume-section">
              <h2 className="subtitle">Work History</h2>

              {experience.map((item) => {
                const hasDates = item.startDate || item.endDate || item.current;

                const bullets = (item.resp || "")
                  .split("\n")
                  .filter((line) => line.trim() !== "");

                return (
                  <div className="entry" key={item.id}>
                    <div className="entry-row">
                      <p className="entry-title">
                        {item.position}
                        {item.position && item.company && ", "}
                        {item.company}
                      </p>

                      {hasDates && (
                        <p className="entry-date">
                          {formatMonth(item.startDate)}
                          {item.startDate &&
                            (item.endDate || item.current) &&
                            " – "}
                          {item.current ? "Current" : formatMonth(item.endDate)}
                        </p>
                      )}
                    </div>

                    {bullets.length > 0 && (
                      <ul className="bullets">
                        {bullets.map((line, index) => (
                          <li key={index}>{line}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </section>
          )}

          {education.length > 0 && (
            <section className="resume-section">
              <h2 className="subtitle">Education</h2>

              {education.map((item) => (
                <div className="entry" key={item.id}>
                  <div className="entry-row">
                    <p>{item.course}</p>
                    <p className="entry-date">{item.date}</p>
                  </div>
                  <p className="entry-title">{item.school}</p>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
