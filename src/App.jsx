import React from 'react'

import Card from './components/Card'



const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.JflGW8e1fT4_ttSuFTQXJwHaHj?pid=Api&P=0&h=220",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.0Eb1VUFSOSpcwYlahbfHLAHaHa?pid=Api&P=0&h=220",
    companyName: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th?id=OIF.uqENG%2bOKLKKa5JxJzrvu1w&pid=Api&P=0&h=220",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Cloud Support Intern",
    tag1: "Part Time",
    tag2: "Internship",
    pay: "$25/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.m1ar389tpEOAFN1NTurqvwHaHa?pid=Api&P=0&h=220",
    companyName: "Tesla",
    datePosted: "3 weeks ago",
    post: "Automation Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.AVcv5NsiKQOJpFo_41gBfAHaHa?pid=Api&P=0&h=220",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$30/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.zKJhnhtnKTj_9I--GATiqAHaEP?pid=Api&P=0&h=220",
    companyName: "Infosys",
    datePosted: "4 days ago",
    post: "System Analyst",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$35/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.CTHbTOslAIUL-xxswNQn_gHaHa?pid=Api&P=0&h=220",
    companyName: "TCS",
    datePosted: "8 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$32/hr",
    location: "Kolkata, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.XDxTk0xxRfEKu_2iIkMx0QHaEK?pid=Api&P=0&h=220",
    companyName: "Adobe",
    datePosted: "10 weeks ago",
    post: "Product Manager",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "San Jose, USA"
  },
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.2oiBEbCOVsFhInNCvBXJ-wHaFj?pid=Api&P=0&h=220",
    companyName: "IBM",
    datePosted: "6 days ago",
    post: "Data Scientist",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.3f-gyLPI4fXP7oofglJNXQHaHa?pid=Api&P=0&h=220",
    companyName: "Netflix",
    datePosted: "2 days ago",
    post: "Security Analyst",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Los Angeles, USA"
  }
];

  return (
    
      <div className="parent">
       {jobOpenings.map(function(elem,idx){
       return <div key={idx}>
          <Card company={elem.companyName} post={elem.post} datePosted={elem.datePosted} tag1={elem.tag1} brandLogo={elem.brandLogo} pay={elem.pay} tag2={elem.tag2} />
        </div>
       })}
       

       

    </div>
  )
}

export default App