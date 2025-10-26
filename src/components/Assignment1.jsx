import "./Assignments.css";

const StudentsData = () => {
  const students = [
    { name: "Ali", marks: 95 },
    { name: "Ahmed", marks: 85 },
    { name: "Hassan", marks: 75 },
    { name: "Huzaifa", marks: 65 },
    { name: "Bilal", marks: 55 },
    { name: "Usman", marks: 45 },
  ];

  const getGrade = (marks) => {
    if (marks >= 90) return "A";
    if (marks >= 80) return "B";
    if (marks >= 70) return "C";
    if (marks >= 60) return "D";
    if (marks >= 50) return "E";
    return "F";
  };

  return (
    <div className="assignments-container">
      <h2>Students Results</h2>

      <div className="results-grid">
        {students.map((s, i) => (
          <div key={i} className={`result-card ${s.marks < 50 ? "failed" : ""}`}>
            <p>
              <b>{s.name}</b> — Marks: {s.marks} — Grade: {getGrade(s.marks)}
            </p>
          </div>
        ))}
      </div>

      <hr />
      <h3>Failed Students</h3>
      <div className="results-grid">
        {students
          .filter((s) => s.marks < 50)
          .map((s, i) => (
            <div key={i} className="result-card failed">
              {s.name} — {s.marks} (Failed)
            </div>
          ))}
      </div>
    </div>
  );
};

export default StudentsData;