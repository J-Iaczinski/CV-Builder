import { useState } from 'react';
import { Button } from './Button';

export function EducacionalInfo() {
  const [showEducation, setShowEducation] = useState(false);

  return (
    <>
      {/* First Name */}

      <Button
        onClick={() => setShowEducation(true)}
        className="btn-educ"
        text={'Add Educacional Experience'}
      />
      {showEducation && <AddEducationInfo />}
    </>
  );
}

export function AddEducationInfo() {
  return (
    <>
      <div className="card">
        <h1>Education</h1>
        {/* College */}
        <div className="input">
          <label htmlFor="Course">Course: </label>
          <input
            id="course"
            name="course"
            type="text"
            placeholder="Electrical Engineering"
          />
        </div>
        {/* Last Name */}
        <div className="input">
          <label htmlFor="lastName">Last Name: </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            placeholder="Fernandez"
          />
        </div>
        {/* Last Name */}
        <div className="input">
          <label htmlFor="email">E-Mail </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="JohnFernandez@email.com"
          />
        </div>
        {/* Phone Number */}
        <div className="input">
          <label htmlFor="phone">Phone: </label>
          <input id="phone" name="phone" type="tel" placeholder="+1 123 4567" />
        </div>
        {/* Age */}
        <div className="input">
          <label htmlFor="age">Age: </label>
          <input id="age" name="age" type="number" placeholder="Age" />
        </div>
        {/* Address */}
        <div className="input">
          <label htmlFor="address">Address: </label>
          <input
            id="address"
            name="address"
            type="text"
            placeholder="Generic Adress, Number 233"
          />
        </div>
      </div>
    </>
  );
}
