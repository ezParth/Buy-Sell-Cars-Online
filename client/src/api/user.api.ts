import axios from "axios"
import { loginAPI, signupAPI } from "./Backend_API" 

interface LoginResponse {
    success?: boolean;
    message?: string;
    username?: string;
    token?: string;
}

export const login = async (username: string, password: string): Promise<LoginResponse> => {
    try {
        const res = await axios.post(loginAPI, { username, password }, {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true
        })

        if(res.data.success) {
            localStorage.setItem("token", res.data.token)
        } else {
            return { success: false, message: `${res.data.message}` }
        }

        return res.data
    } catch (error) {
        console.log("Error during login")
        return { success: false, message: `An Unexpected error occured - ${error}` }
    }
}

export const signup = async (username: string, password: string): Promise<LoginResponse> => {
    try {
        const res = await axios.post(signupAPI, { username, password }, {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true
        })

        if(res.data.success) {
            localStorage.setItem("token", res.data.token)
        }else {
            console.log("Error during signup -> ", res.data.message)
        }

        return res.data
    } catch (error) {
        console.log("Error during signup");
        return { success: false, message: `An Unexpected error occured - ${error}` }
    }
}
