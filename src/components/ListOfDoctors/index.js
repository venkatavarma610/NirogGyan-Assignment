
import React, { useState } from 'react';
import "./index.css"

const ListOfDoctos =(props)=>{
    const{ListOfDoctos}=props
    const{profileImage,name,specialization,availability,schedule,navigateUrl}=ListOfDoctos
    
    const [showForm, setShowForm] = useState(false);  
    const [formData, setFormData] = useState({
    patientName: "",
    email: "",
    datetime: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleClick = () => {
    setShowForm(true);
    setSubmitted(false); 
  };

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });

  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);
    setShowForm(false);
    
  };
 

    return(
        <>

        <li className="bg-con">
            <div className="data-con">
                <img src={profileImage} alt={name} className="img"/>
                <h1 className="name-heading">{`Dr.${name}`}</h1>
                <p className="specialization">{specialization}</p>
                <p className="available">{availability}</p>
                <h1 className="timings-heading">Available Timings</h1>      
                <ul className="time-list">
                    {Object.entries(schedule).map(([day,time]) => (
                        <li key={day}>{`${day} : ${time}`}</li>
                    ))}
                </ul>
                <button type="button" className="btn" onClick={handleClick}>Book Appointment</button>
                
                <a  href={navigateUrl} className="anchor-link" target="_blank" rel="noopener noreferrer">Click & scroll down to Show clear information</a>
            </div> 
        </li>
        

        {showForm && (
        // <div className="add" id="add-dat">
          <form onSubmit={handleSubmit} className="form-container">
            <label htmlFor="patientName">Patient Name:</label>
            <input
              type="text"
              id="patientName"
              name="patientName"
              placeholder="Enter patient's name"
              value={formData.patientName}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="datetime">Appointment Date & Time:</label>
            <input
              type="datetime-local"
              id="datetime"
              name="datetime"
              value={formData.datetime}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn-submit">
              Confirm Appointment
            </button>
          </form>
        // </div>
      )}

      {submitted && (
        <div className="confirmation-msg">
          Appointment booked for <strong>{formData.patientName}</strong> on{" "}
          <strong>{new Date(formData.datetime).toLocaleString()}</strong>. We’ll contact you at <strong>{formData.email}</strong>.
        </div>
      )}


    </>
    )
}

export default ListOfDoctos


// key={day}