import axios from "axios"
import { getAvatarAPI, getUserDetailsAPI, loginAPI, logoutAPI, signupAPI, uploadAvatarAPI } from "./Backend_API" 

interface LoginResponse {
    success?: boolean;
    message?: string;
    username?: string;
    token?: string;
}

interface AvatarResponseInterface {
    success: boolean;
    message: string;
    avatar: string;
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
            localStorage.setItem("username", res.data.username)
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
            localStorage.setItem("username", res.data.username)
        }else {
            console.log("Error during signup -> ", res.data.message)
        }

        return res.data
    } catch (error) {
        console.log("Error during signup");
        return { success: false, message: `An Unexpected error occured - ${error}` }
    }
}

export const logout = async (token: string) => {
    try {
        const res = await axios.get(logoutAPI, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        console.log("RESPONSE OF LOGOUT - ", res)
        return res.data
    } catch (error) {
        console.log("Error during logout - ", error)
        throw error
    }
}

export const uploadImage = async (file: File, token: string) => {
    try {
        const formData = new FormData()
        formData.append("avatar", file)
        const res = await axios.post(uploadAvatarAPI, formData, { 
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data"
            }
         })

         return res.data
    } catch (error) {
        console.log("Error during uploading tha image in frontend side - ", error)
    }
}

export const getUserDetails = async (token: string) => {
    try {
        // const token = localStorage.getItem("token")
        if(!token) {
            throw new Error("Token not found please login")
        }
        const res = await axios.get(getUserDetailsAPI, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        console.log("Response => ", res.data)
        return res.data
    } catch (error) {
        console.log("Error in fetching user details in frontend side - ", error)
    }
}

export const getUserAvatar = async (token: string) => {
    try {
        const res = await axios.get(getAvatarAPI, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return res.data as AvatarResponseInterface
    } catch (error) {
        console.log("Error fetching avatar", error)
        throw error
    }
}
