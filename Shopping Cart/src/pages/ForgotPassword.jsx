
import {useForm} from "react-hook-form";
import api from "../api/Usersdata.js"
import { useState } from 'react';

const ForgotPassword = () => {
    const {register, handleSubmit,formState:{errors}} = useForm();
    const [message,setMessage] = useState("")
    const [loading, setLoading] = useState(false);
    const [error,setError]= useState("")

    const handleForgetPw = async(data) => {
        setMessage("");
        setError("");
        setLoading(true);
        try {
            const res = await api.post("/auth/forgot-password", 
                {email:data.email}
            );

            setMessage(res.data.message)
            
        } catch (error) {
            
            console.log("ERR RECOVERING YOU PassWord",error)

        }finally{
            setLoading(false);
        }
    }

  return (
    <div>
        <div>
            <h2>Did ypu forgot your password.</h2>
            
            <p>Fill your correct email address to recover your password. </p>
        </div>

        <div>
            {error && (
                <p class className= "text-red-400 flex items-center justify-center font-semibold">{error}</p>
            )}
            <form onSubmit={handleSubmit(handleForgetPw)}>
                <label >Email :</label>
                <input type="email"
                {...register("email", {
                    required:"email is required",
                    message: "You mmust enter your corrected email"
                })} />

                {errors.email &&(
                    <p>{errors.email.message}</p>
                )}

                <button type='submit'>
                   {loading? "loading ...." :"sent reset link"}
                </button>
            </form>

            {message && (
                <p>{message}</p>
            )}
        </div>
    </div>
  )
}

export default ForgotPassword