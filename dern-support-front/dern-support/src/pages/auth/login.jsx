import { useContext, useRef, useState } from "react";
import { Login } from "../../utils/api/auth";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { UserContext } from "../../contexts/UserContext";
import ErrorModal from "../../components/errors/errorModal";
import { useNavigate } from "react-router";

export default function LoginPage() {
  const email = useRef(null);
  const password = useRef(null);
 
  const {setData} = useContext(UserContext)
  const [errors, setErrors] = useState({});
  const [loginErr, setLoginErr] = useState(null); // حالة لتخزين الخطأ من الـ API

  const validateForm = () => {
    let isValid = true;
    let errors = {};

    if (!email.current.value) {
      isValid = false;
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email.current.value)) {
      isValid = false;
      errors.email = "Please enter a valid email";
    }

    if (!password.current.value) {
      isValid = false;
      errors.password = "Password is required";
    }


    setErrors(errors); 

    return isValid;
  };
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault();
    if (validateForm()) {
        const data = {
            "email": email.current.value,
            "password": password.current.value,
        };
        Login(data, setLoginErr , setData , navigate); 
    }
  };
  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-black p-5">
        <div className="w-full max-w-lg relative">
          <h1 className="text-white text-center font-bold text-3xl mb-5">LOGIN</h1>

          {/* Modal to show registration error above the form */}
          {loginErr && (
            <ErrorModal error = {loginErr} setError = {setLoginErr} ></ErrorModal>
          )}
          <form className="w-full" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-wrap -mx-3 mb-6">
              
              <div className="w-full md:w-1/1 px-3">
                <label className="block uppercase tracking-wide text-gray-300 text-xs font-bold mb-2" htmlFor="grid-last-name">
                  Email
                </label>
                <input
                  ref={email}
                  className="appearance-none block w-full bg-gray-800 text-white border border-gray-700 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-gray-700"
                  id="grid-last-name"
                  type="email"
                  placeholder="Email@Domain.com"
                />
                {errors.email && <span className="text-red-500 text-xs">{errors.email}</span>}
              </div>
            </div>
            <div className="flex flex-wrap -mx-3 mb-6">
              <div className="w-full px-3">
                <label className="block uppercase tracking-wide text-gray-300 text-xs font-bold mb-2" htmlFor="grid-password">
                  Password
                </label>
                <input
                  ref={password}
                  className="appearance-none block w-full bg-gray-800 text-white border border-gray-700 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-gray-700"
                  id="grid-password"
                  type="password"
                  placeholder="******************"
                />
                {errors.password && <span className="text-red-500 text-xs">{errors.password}</span>}
              </div>
            </div>
            <div className="flex flex-wrap -mx-3 mb-2">
              
            </div>
            <button
              type="submit"
              onClick={submit}
              className="bg-violet-800 w-full md:w-1/1 mb-6 md:mb-0 cursor-pointer my-5 text-white font-bold py-2 px-4 rounded"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
