import Section1 from "./components/section1/Section1"
import Section2 from "./components/section2/Section2";
const App = () => {
 const users =[
  {
    img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1376',
    intro:'',
    color:'orange',
    tag:'Satisfied'
  },

  { 
    img:'https://images.unsplash.com/photo-1618488220787-aaee29f8871f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=500',
    intro:'',
    color:'royalblue',
    tag:'Underserved'
  },

  {
    img:'https://images.unsplash.com/photo-1545946445-6bb594019647?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDMxfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500',
    intro:'',
    color:'aqua',
    tag:'Underbanked'
  },
  
  { 
    img:'https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500',
    intro:'',
    color:'royalblue',
    tag:'Underserved'
  },

  {
    img:'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
    intro:'',
    color:'aqua',
    tag:'Underbanked'
  }
 ]
  
  return (
    
    <div className="h-screen w-full">
      <Section1 users={users} />
      <Section2 />
     
    </div>
  )
}

export default App


