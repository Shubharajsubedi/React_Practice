
import { useEffect, useState } from "react"
import NavbarForPages from "../../components/NavbarForPages";
import api from "../../api/Usersdata";



const CustomerDashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    const fetchData = async () => {

      try {
        const res = await api.get("/auth/getme");
        setUser(res.data.user)

      } catch (error) {
        setError("Error loading the data")
        console.log("Error loading the data",error)
      }finally{
        setLoading(false);
      }
    }
    fetchData();
  },[])


  if(loading){
    return <p>Loading ....</p>
  }
  return (
    <>
      <NavbarForPages/>

      <div>
        {error &&  (
          <p 
          className="flex items-center justify-center text-red-400">
            {error}</p>
        )}



        <div>
          <p 
          className=" text-4xl font-semibold mt-2"
          >Welcome  {user.username} !!</p>
          <p 
          className="py-4">
          See. What do you want today ? </p>
        </div>
      </div>

     
    </>
    
  )
}

export default CustomerDashboard