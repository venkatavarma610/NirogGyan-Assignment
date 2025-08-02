
import { Component } from "react";
import ListOfDoctos from "../ListOfDoctors"
import "./index.css"

const doctorsList=[
  {
    "id": "doc1",
    "name": " Ayesha Khan",
    "specialization": "Cardiologist",
    "profileImage": "https://images.squarespace-cdn.com/content/v1/6153d098fb4e280efb80b110/fcacea28-a347-4b71-a310-6c93c5728521/IMG_2189.JPG?format=500w",
    "availability": "Available Today",
    "schedule": {
      "Monday": "9:00 AM - 1:00 PM",
      "Tuesday": "On Leave",
      "Wednesday": "9:00 AM - 1:00 PM"
    },
    "navigateUrl":"https://www.ayesha-khan.com/aboutme"
  },
  {
    "id": "doc2",
    "name": " Rohan Mehta",
    "specialization": "Dermatologist",
    "profileImage": "https://www.arthritispa.com/wp-content/uploads/2024/12/Dr.-Mehta-1000x1000-TRANSPARENT.png",
    "availability": "Fully Booked",
    "schedule": {
      "Monday": "10:00 AM - 2:00 PM",
      "Wednesday": "1:00 PM - 5:00 PM",
      "Friday": "9:00 AM - 12:00 PM"
    },
    "navigateUrl":"https://www.arthritispa.com/team-member/rohan-mehta/"
  },
  {
    "id": "doc3",
    "name": " Anjali Verma",
    "specialization": "Pediatrician",
    "profileImage": "https://tse3.mm.bing.net/th/id/OIP.ihwYcPPySsUv0heLc7sQuAHaEK?pid=Api&P=0&h=180",
    "availability": "Available Today",
    "schedule": {
      "Tuesday": "9:00 AM - 11:00 AM",
      "Thursday": "11:00 AM - 3:00 PM",
      "Saturday": "10:00 AM - 2:00 PM"
    },
    "navigateUrl":"https://in.search.yahoo.com/search?fr=mcafee&type=E210IN660G0&p=dr+Anjali+Verma"
  },
  {
    "id": "doc4",
    "name": " Sanjay Patel",
    "specialization": "Neurologist",
    "profileImage": "https://tse3.mm.bing.net/th/id/OIP.MFSH0Q7QNGmZVwft_4kwtwHaHa?pid=Api&P=0&h=180",
    "availability": "On Leave",
    "schedule": {
      "Monday": "On Leave",
      "Tuesday": "On Leave",
      "Wednesday": "On Leave"
    },
    "navigateUrl":"https://in.search.yahoo.com/search?fr=mcafee&type=E210IN660G0&p=dr+Sanjay+Patel"
  },
  {
    "id": "doc5",
    "name": " Meera Das",
    "specialization": "Gynecologist",
    "profileImage": "https://nehu.ac.in/public/assets/images/faculty/IMG_meera_chettri_das.jpg",
    "availability": "Available Today",
    "schedule": {
      "Monday": "8:00 AM - 12:00 PM",
      "Wednesday": "1:00 PM - 5:00 PM",
      "Friday": "9:00 AM - 1:00 PM"
    },
    "navigateUrl":"https://nehu.ac.in/faculty/display/245/Dr-Meera-C-Das"
  },
  {
    "id": "doc6",
    "name": " Arjun Sharma",
    "specialization": "Orthopedic Surgeon",
    "profileImage": "https://media.licdn.com/dms/image/v2/D5603AQHg0SAoW8qvBw/profile-displayphoto-shrink_400_400/B56ZdQr_OWHEAg-/0/1749405398911?e=1756944000&v=beta&t=Kl3vC1mJOZtPt4Lo7qp61fXb25UUFvr1bUtJ7Z4gY44",
    "availability": "Fully Booked",
    "schedule": {
      "Tuesday": "10:00 AM - 2:00 PM",
      "Thursday": "12:00 PM - 4:00 PM"
    },
    "navigateUrl":"https://www.linkedin.com/in/arjunrn/"
  },
  {
    "id": "doc7",
    "name": " Nidhi Dhawan",
    "specialization": "ENT/ Otorhinolaryngologist",
    "profileImage": "https://imagesx.practo.com/providers/dr-nidhi-dhawan-ent-otorhinolaryngologist-delhi-cab787bc-1c32-4046-84d2-4f193df75218.jpg?i_type=t_70x70-2x-webp",
    "availability": "Available Today",
    "schedule": {
      "Monday": "9:00 AM - 1:00 PM",
      "Thursday": "10:00 AM - 2:00 PM",
      "Saturday": "8:00 AM - 12:00 PM"
    },
    "navigateUrl":"https://www.practo.com/delhi/doctor/dr-dhawan-nidhi-ear-nose-throat-ent-specialist"
  },
  {
    "id": "doc8",
    "name": " KULKARNI VINAY",
    "specialization": "DERMATOLOGY",
    "profileImage": "https://www.dmhospital.org/images/Hospital/Doctor/Small/Vinay-Kulkarni.jpg",
    "availability": "Available Today",
    "schedule": {
      "Tuesday": "9:00 AM - 12:00 PM",
      "Thursday": "1:00 PM - 5:00 PM",
      "Sunday": "10:00 AM - 1:00 PM"
    },
    "navigateUrl":"https://www.dmhospital.org/doctor-details/VINAY-KULKARNI"
  },
  {
    "id": "doc9",
    "name": " Priya R Nair",
    "specialization": "Psychiatrist,Neuropsychiatrist",
    "profileImage": "https://imagesx.practo.com/providers/dr-priya-r-nair-psychiatrist-hyderabad-5a849987-7de3-48cf-95f4-6ae3531fd6fa.jpg?i_type=t_70x70-2x-webp",
    "availability": "Fully Booked",
    "schedule": {
      "Monday": "1:00 PM - 5:00 PM",
      "Wednesday": "9:00 AM - 12:00 PM",
      "Friday": "2:00 PM - 6:00 PM"
    },
    "navigateUrl":"https://www.practo.com/hyderabad/doctor/priya-r-nair-psychiatrist"
  },
  {
    "id": "doc10",
    "name": " Karan Bhatt",
    "specialization": "Medical Doctor",
    "profileImage": "https://static.medsynapse.app/resources/hcps/images/89/09cade85-fc24-4e87-a188-ca9334b684a7_25.jpg",
    "availability": "Available Today",
    "schedule": {
      "Monday": "10:00 AM - 1:00 PM",
      "Wednesday": "3:00 PM - 6:00 PM",
      "Friday": "9:00 AM - 11:00 AM"
    },
    "navigateUrl":"https://www.linkedin.com/in/dr-karan-bhatt-745443235/"
  }
]

class HomeData extends Component{

    state={userInput:"".toString(),placeholderValue:"Search Doctors"}

    changeCall=(event)=>(
        this.setState({userInput:event.target.value})
        
    )
       
    

    render(){
        const {userInput}=this.state
        
        const filterData=doctorsList.filter((eachDocotor)=>eachDocotor.name.toLowerCase().includes(userInput))
            
    
        

        return (
            <div className="bg-con">
                <div className="input-Con">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search search-img" viewBox="0 0 16 16">
                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
                    </svg>
                    <input type="search" name="userInput" className="inputEle" onChange={this.changeCall} value={userInput} placeholder="Search Doctors"/>
                </div>
                <ul>
                    {filterData.map((eachDoctor)=>(
                    <ListOfDoctos ListOfDoctos={eachDoctor} key={eachDoctor.id} />
                    ))}
                </ul>
            </div>
        )
    }
}

export default HomeData