import React from "react";
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";
function App() {
   const users =[
     {
        img:'https://media.istockphoto.com/id/2161410051/photo/businesswoman-analyzing-data-on-tablet.jpg?s=2048x2048&w=is&k=20&c=0oLHR7HShk17x5tPdZHcJdLewc0ZMVIOv8C_RXnQnXI=',
        intro:'',
        color:'royalblue',
        tag:'Satisified'
      },
       {
        img:'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        intro:'',
         color:'lightseagreen',
        tag:'Underbanked'
      },
     
     
      {
        img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
       , intro:'',
        color:'orange',
       tag:'Underserved'
      }
        
      
    ]
  return (
   
    <div >

      <Section1 users={users} />
      <Section2/>
      
    </div>
  );
}

export default App;