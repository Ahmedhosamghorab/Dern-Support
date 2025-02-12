import { useRef, useState } from "react";
import { Register } from "../../utils/api/auth";
import { CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router";
import ErrorModal from "../../components/errors/errorModal";
export default function RegisterPage({admin}) {
  let header = null
  if(admin){
    header =  "Create New User"
  }else{
    header ="Register"

  }
  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);
  const role = useRef(null);
  
  const [errors, setErrors] = useState({});
  const [registerErr, setRegisterErr] = useState(null); // حالة لتخزين الخطأ من الـ API
  const [successMsg, setSuccessMsg] = useState(null); // حالة لتخزين الخطأ من الـ API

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

    if (!name.current.value) {
      isValid = false;
      errors.name = "Name is required";
    }

    if (!role.current.value) {
      isValid = false;
      errors.role = "Role is required";
    }

    setErrors(errors); 

    return isValid;
  };

  const submit = (e) => {
    e.preventDefault();

    if (validateForm()) {
        const data = {
            "email": email.current.value,
            "password": password.current.value,
            "name": name.current.value,
            "role": role.current.value
        };
        Register(data, setRegisterErr , setSuccessMsg); // تعيين الخطأ في حالة state
    }
  };

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-black p-5">
        <div className="w-full max-w-lg relative">
        <h1 className="text-white text-center font-bold text-3xl mb-5">{header}</h1>
          {/* Modal to show registration error above the form */}
          {registerErr && (

                       <ErrorModal error = {registerErr} setError = {setRegisterErr} ></ErrorModal>
           
          )}
                 {successMsg && (

<div className="absolute top-1/2 h-[50%] flex flex-col justify-center items-center left-1/2 transform -translate-x-1/2 -translate-y-1/2 p-4 bg-gray-800 text-white text-center rounded-lg w-[90%] sm:w-[400px]">
        <div className="animate-ping mb-1">
<CheckCircleIcon className="h-10 w-10 text-green-500" />
</div>
  <p>{successMsg}</p>

{!admin &&   <Link
    
    onClick={
        () => setSuccessMsg(null)
    }
    className="mt-2 bg-green-700 text-white px-4 py-2 rounded"
    to={"/"}
  >
    Go To Login 
  </Link>}
</div>
)}

          <form className="w-full" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-wrap -mx-3 mb-6">
              <div className="w-full md:w-1/1 px-3 mb-6 md:mb-0">
                <label className="block uppercase tracking-wide text-gray-300 text-xs font-bold mb-2" htmlFor="grid-first-name">
                  Name
                </label>
                <input
                  ref={name}
                  className="appearance-none block w-full bg-gray-800 text-white border border-gray-700 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-gray-700"
                  id="grid-first-name"
                  type="text"
                  placeholder="Jane"
                />
                {errors.name && <span className="text-red-500 text-xs">{errors.name}</span>}
              </div>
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
              <div className="w-full md:w-1/1 px-3 mb-6 md:mb-0">
                <label className="block uppercase tracking-wide text-gray-300 text-xs font-bold mb-2" htmlFor="grid-role">
                  Role
                </label>
                <select
                  ref={role}
                  className="block appearance-none w-full bg-gray-800 text-white border border-gray-700 py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-gray-700"
                  id="grid-role"
                >
                  <option value="">Select a role</option>
                  {admin &&  <option value="admin">Admin</option>
                  }
                  <option value="individual">Individual</option>
                  <option value="business">Business</option>
                  <option value="business">Businesses</option>
                  <option value="admin">admin</option>

                </select>
                {errors.role && <span className="text-red-500 text-xs">{errors.role}</span>}
              </div>
            </div>
            <button
              type="submit"
              onClick={submit}
              className="bg-violet-800 w-full md:w-1/1 mb-6 md:mb-0 cursor-pointer my-5 text-white font-bold py-2 px-4 rounded"
            >
              {header}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
