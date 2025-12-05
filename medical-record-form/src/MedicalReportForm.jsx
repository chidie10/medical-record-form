import {useForm} from "react-hook-form";
import { useState } from "react";
import "./App.css";



export default function MedicalReportForm() {
   const { register, handleSubmit: rhfSubmit, formState: { errors } } = useForm();

const onSubmit = (data) => {
  console.log("FORM SUBMITTED:", data);
  alert("Form Submitted Successfully!");
};
        

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    date: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    postal: "",
    country: "",
    phone: "",
    email: "",
    height: "",
    weight: "",
    medicalCare: "",
    drugAllergy: "",
    foodAllergy: "",
    tuberculosis: "",
    mentalCare: "",
    eatingRestriction: "",
    chronicDisease: "",
    diagnosisFile: null,
    family: {
      mother: { age: "", goodHealth: "", problems: "", alive: "" },
      father: { age: "", goodHealth: "", problems: "", alive: "" },
      brother: { age: "", goodHealth: "", problems: "", alive: "" },
      sister: { age: "", goodHealth: "", problems: "", alive: "" },
    },
  });

  // Handle normal inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle family table
  const handleFamily = (member, field, value) => {
    setForm({
      ...form,
      family: {
        ...form.family,
        [member]: { ...form.family[member], [field]: value },
      },
    });
  };

  // File upload
  const handleFile = (e) => {
    setForm({ ...form, diagnosisFile: e.target.files[0] });
  };
  

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("FORM SUBMITTED:", form);
    alert("Form Submitted Successfully!");
  };

  

  return (

    <form className= "form-firstname" onSubmit={rhfSubmit(onSubmit) } style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
      <h2 className="medical">Medical Report Form</h2>
    
      {/* PATIENT INFORMATION */}
      <h3 className="patient-information">Patient Information</h3>
      <input 
  name="firstName" 
  placeholder="First Name"
  {...register("firstName", { required: true })}
  onChange={handleChange}
/>
{errors.firstName && <span className="error">This field is required</span>}

<input 
  name="lastName" 
  placeholder="Last Name"
  {...register("lastName", { required: true })}
  onChange={handleChange}
/>
{errors.lastName && <span className="error">This field is required</span>}

<input 
  name="dob" 
  type="date"
  {...register("dob", { required: true })}
  onChange={handleChange}
/>
{errors.dob && <span className="error">This field is required</span>}

<input 
  name="date" 
  type="date"
  {...register("date", { required: true })}
  onChange={handleChange}
/>
{errors.date && <span className="error">This field is required</span>}
        <input name="address1" placeholder="Address Line 1" onChange={handleChange} />
        <input name="address2" placeholder="Address Line 2" onChange={handleChange} />
        <input name="city" placeholder="City" onChange={handleChange} />


      

      <input name="state" placeholder="State" onChange={handleChange} />
      <input name="postal" placeholder="Postal / Zip Code" onChange={handleChange} />

      <select name="country" onChange={handleChange}>
        <option value="">Select Country</option>
        <option>Nigeria</option>
        <option>United States</option>
        <option>Canada</option>
        <option>United Kingdom</option>
        <option>Australia</option>
      </select>
      

      <input name="phone" placeholder="Phone Number" onChange={handleChange} />

      <input
       name="email" 
       placeholder="Email Address"
       {...register("email",{required: true,})}
        onChange={handleChange} />
      {errors.email && <span className="error">This field is required</span>}
      

      {/* HEALTH HISTORY */}
      <h3>Health History</h3>
      <input name="height" placeholder="Height" onChange={handleChange} />
      <input name="weight" placeholder="Weight" onChange={handleChange} />

      {/* YES/NO FIELDS */}
      {[
        ["medicalCare", "Are you presently under medical care?"],
        ["drugAllergy", "Do you have any drug allergies?"],
        ["foodAllergy", "Do you have food or environmental allergies?"],
        ["tuberculosis", "Have you ever had tuberculosis or a positive test?"],
        ["mentalCare", "Have you ever been cared for by a mental health clinician?"],
        ["eatingRestriction", "Have you ever restricted your eating?"],
        ["chronicDisease", "Is the patient diagnosed with chronic disease?"],
      ].map(([key, label]) => (
        <div key={key}>
          <p>{label}</p>
          <label>
            <input type="radio" name={key} value="Yes" onChange={handleChange} /> Yes
          </label>
          <label>
            <input type="radio" name={key} value="No" onChange={handleChange} /> No
          </label>
        </div>
      ))}

      {/* FILE UPLOAD */}
      {form.chronicDisease === "Yes" && (
        <>
          <p>If yes, please upload diagnosis documents.</p>
          <input type="file" onChange={handleFile} />
        </>
      )}

      {/* FAMILY HEALTH HISTORY */}
      <h3>Family Health History</h3>
      {["mother", "father", "brother", "sister"].map((member) => (
        <div key={member} style={{ marginBottom: 20 }}>
          <h4>{member.toUpperCase()}</h4>
          <input
            placeholder="Age"
            onChange={(e) => handleFamily(member, "age", e.target.value)}
          />
          <input
            placeholder="In Good Health?"
            onChange={(e) => handleFamily(member, "goodHealth", e.target.value)}
          />
          <input
            placeholder="Known Health Problems"
            onChange={(e) => handleFamily(member, "problems", e.target.value)}
          />
          <input
            placeholder="Alive? (Yes/No)"
            onChange={(e) => handleFamily(member, "alive", e.target.value)}
          />
        </div>
      ))}

      <h3>Privacy Notice</h3>
      <p style={{ fontSize: 14 }}>
        The health information that you provide is protected by EHealthAfrica...
      </p>

      <button className="submit-button" type="submit">Submit</button>
    </form>
  );
}
