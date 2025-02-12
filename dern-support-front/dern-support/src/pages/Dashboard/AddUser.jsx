import RegisterPage from "../auth/register";

export default function AddUsers() {

  return (
    <div className="w-[85vw] max-md:w-full flex flex-col justify-center items-center bg-black min-h-screen  relative max-md:left-0 left-[15%]">

   <RegisterPage admin =  {true} />
   </div>
  );
}
