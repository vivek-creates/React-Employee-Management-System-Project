import { useState } from "react";

export const Login = ({ handleLogin }) => {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    const onSubmit = (e) => {
        e.preventDefault();
        handleLogin(email, pass);
        setEmail("");
        setPass("");
    }


    return (
        <div className="h-screen bg-indigo-900 flex justify-center items-center ">
            <form onSubmit={(e) => {
                onSubmit(e);
                console.log("form submited");
                setEmail("");
                setPass("");
            }}
                className="bg-amber-50 w-[28%] h-auto px-5 py-4 flex flex-col justify-between rounded-md">

                <div className="flex flex-col py-0.5">
                    <label htmlFor="">Email Address</label>
                    <input type="text" placeholder="you@example.com"
                        className="bg-gray-400 rounded-lg py-2.5 px-3 outline-none"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                        }}
                    />
                </div>

                <div className="flex flex-col py-0.5">
                    <label htmlFor="">Password</label>
                    <input type="password" placeholder="Enter 6 character or more"
                        className="bg-gray-400 rounded-lg py-2.5 px-3 outline-none"
                        value={pass}
                        onChange={(e) => {
                            setPass(e.target.value);
                        }}
                    />
                </div>

                <button className="bg-red-700 py-3 rounded-lg w-full mt-3 text-white hover:scale-95 outline-none">Login</button>
            </form>

        </div>
    )
}