import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as authLogin } from "../store/authslice";
import { Button, input, Logo } from "./indecs";
import { useDispatch } from "react-redux";
import authService from "../appwrite/auth";
import { useForm } from "react-router-dom";
function Login() {
  const naviget = useNavigate();
  const dispatch = useDispatch();
  const { register, HandSubmit } = useForm();
  const [error, setError] = useState("");

  const Login = async (data) => {
    setError("");
    try {
      const session = await authService.login(data);
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) dispatch(authLogin(userData));
        naviget("/");
      }
    } catch (error) {
      setError(error.massage);
    }
  };

  return (
    <div className="flex items-center justify-center w-full">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 not-even:border-black/10`}
      >
        <div className="mb-2 flex justify-center">
            <span className="inline-block w-full max-w-[100px]">
                <Logo width="100%"/>
            </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight"> Sing in to your account</h2>
        <p className="mt-2 text-center text-base text-black/60">
        Don&apos;t have any account ?&nbsp;
        <Link 
         to="/signup"
         className="font-medium text-primary transition-all duration-200 hover:underline"> Sign Up
       
        
        </Link>
        </p>
        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
        <form action="" onSubmit={HandSubmit(Login)} className="mt-8">
            <div className="space-y-5">
              <input  
              label="Email :"
              placeholder="Enter your email"
              type="email"
              {...register("email", {
                required:true,
                validate:{
                    matchPatern:(value)=> /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value) ||"Email must be a vailid address"

                }
              })}

              
              />
              <Input
              label="Password"
              type="password"
              placeholder="Enter your password "
              {...register("password",{
                required:true
              })}
              />
              <button type="submit"> Sign in</button>


            </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
