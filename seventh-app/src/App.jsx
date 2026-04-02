import { Routes } from "react-router-dom";
import Navbar from "./Navbar";

function Homa(){
  return (
    <>
    <Navbar/>
    <Routes>
      <Routs path="/offers" element={<Offers/>}/>
    </Routes>
    <h1 style={{textAlign: "center", marginTop: "20px", color: "green"}}>In the nama of Allah</h1>
    </>
  )
}
export default Homa;