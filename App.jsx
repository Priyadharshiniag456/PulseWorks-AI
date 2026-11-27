// import Card from "./assets/Components/Card";
// import Mobiles from "./assets/Components/Mobiles";
// import Watches from "./assets/Components/Watches";
import { useState } from "react";

function App(){

  let[student,setStudent]=useState("lakshu");
let[age,setAge]=useState("20")
  let name="Priya";

  function Change(){
setStudent("Angel");  
setAge("33")
    name="Gnanisha";
    console.log(name)
  }
 return(
  <>
  <h1>{student}</h1>
  <h1>{name}</h1>
<h1>{age}</h1>
<button onClick={Change}>Change Name</button>
<button onClick={Change}>Change Age</button>

     {/* <h1>Baththa</h1>    
     <h2>Shabari</h2>
     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto ullam id vel, quam neque atque porro beatae! Autem ipsam laboriosam dignissimos dicta veritatis voluptas sit sint, atque animi, maiores ea.</p>
     <Watches/>
//     <Mobiles/>     */}  
  </>
 )

 }
export default App;
