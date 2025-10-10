import React, {useState} from 'react'
import { Link , useNavigate } from 'react-router-dom'
import {login as authLogin} from '../store/authslice'
import {Button , input, Logo} from "./indecs"
import { useDispatch } from 'react-redux'
import authService from "../appwrite/auth"
import { useForm } from 'react-router-dom'
function Login() {
    const naviget = useNavigate()
    const dispatch = useDispatch()
    const {register, HandSubmit} = useForm()
    const [error , setError] =  useState("")
    

    const Login = async(data)=>{
        setError("")
        try {
            const session = await authService.login(data)
            if(session){
                const userData = await  authService.getCurrentUser()
                if(userData) dispatch(authLogin(userData));
                naviget("/")
            }
        } catch (error) {
            setError(error.massage)
        }
    }

  return (
    <div>Login</div>
  )
}

export default Login