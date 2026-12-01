const initialResumeData = {
  personalInfo: {
    firstName: "",
    lastName: "",
    desc: "",
    email: "",
    phone: "",
    address: "",
    age: "",
  },

  education: [],

  experience: [],
};

export default initialResumeData;

export const emptyEntries = {
  education: {
    school: "",
    course: "",
    date: "",
  },
  experience: {
    company: "",
    position: "",
    resp: "",
    startDate: "",
    endDate: "",
  },
};
