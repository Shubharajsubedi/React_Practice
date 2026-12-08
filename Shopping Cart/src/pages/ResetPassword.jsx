
import  api  from '../api/Usersdata.js'
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useState } from 'react';


const ResetPassword = () => {
    const {token} = useParams();
    const {register,handleSubmit,watch,formState:{errors}}=useForm();
    const [message,setMessage]=useState("");
    const navigate = useNavigate();


    const handleReset = async(data) => {
        try {
            const res = await api.post(`/auth/reset-password/${token}`,
                {password:data.password}
            )
            setMessage(res.data.message);
            navigate("/login");
        } catch (error) {
            console.log("ERROR SETTING PASSWORD",error)
        }
    }

  return (
    <div>
        <div>
            <form onSubmit={handleSubmit(handleReset)}>
                <label>Password: </label>
                <input type="password"
                {...register("password", {
                    required: "Pasword is required" ,
                    minLength :{ value:5, 
                        message: "password must be greater than 5 characters."}
                })} />

                {errors.password && (
                    <p>{errors.password.message}</p>
                )}

                <label >Confirm Password: </label>
                <input type="password" 
                {...register("confirmpassword" ,{
                    required: "You must confirm your password",
                    validate: (value) => value === watch("password") ||  "Password did not matched"
                }
                    
                )} />


                {errors.confirmpassword &&(
                    <p>{errors.confirmpassword.message}</p>
                )}

                <button type='submit'
                >Set Password</button>
            </form>
        </div>
        {message && (
            <p>{message}</p>
        )}
    </div>
  )
}

export default ResetPassword