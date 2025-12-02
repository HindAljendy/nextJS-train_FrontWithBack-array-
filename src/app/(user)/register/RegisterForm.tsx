"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const RegisterForm = () => {

    // call Hook :
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const formSubmitHandler = (e: React.FormEvent) => {
        e.preventDefault();

        /* validation : */
        if (username === "") return toast.error("Username is required");
        if (email === "")    return toast.error("Email is required");
        if (password === "") return toast.error("Password is required");

        console.log({username , email, password });

        /*  توجيه المستخدم الى الصفحة الرئيسية بعد اتمام عملية تسجيل  الحساب */
        router.replace('/');
    }
    return (
        <form onSubmit={formSubmitHandler}>
            <input
                type="text"
                name="username"
                placeholder='Enter Your Name'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <input
                type="email"
                name="email"
                placeholder='Enter Your Email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                name="password"
                placeholder='Enter Your Password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Register</button>
        </form>
    )
}

export default RegisterForm