import "./editor.css";

export function PersonalInfo({ onInputChange }) {
  return (
    <>
      <h2>Personal Information</h2>
      <div className="card">
        {/* First Name */}
        <div className="input">
          <label htmlFor="firstName">Full Name: </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            placeholder="John"
            onChange={onInputChange}
          />
        </div>
        {/* Last Name */}
        <div className="input">
          <div className="input">
            <label htmlFor="desc">Description: </label>
            <textarea
              id="desc"
              name="desc"
              rows={4}
              maxLength={300}
              placeholder="Write a short description about yourself"
              onChange={onInputChange}
            />
          </div>
        </div>
        {/* Last Name */}
        <div className="input">
          <label htmlFor="email">E-Mail </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="JohnFernandez@email.com"
            onChange={onInputChange}
          />
        </div>
        {/* Phone Number */}
        <div className="row">
          <div className="input">
            <label htmlFor="phone">Phone: </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+1 123 4567"
              onChange={onInputChange}
            />
          </div>
          {/* Age */}
          <div className="input">
            <label htmlFor="age">Age: </label>
            <input
              id="age"
              name="age"
              type="number"
              placeholder="Age"
              onChange={onInputChange}
            />
          </div>
        </div>
        {/* Address */}
        <div className="input">
          <label htmlFor="address">Address: </label>
          <input
            id="address"
            name="address"
            type="text"
            placeholder="Generic Adress, Number 233"
            onChange={onInputChange}
          />
        </div>
      </div>
    </>
  );
}
