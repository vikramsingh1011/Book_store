// import React from "react";
// import { Link } from "react-router-dom";
// import Login from "./Login";
// import { useForm } from "react-hook-form";

// const Signup = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   const onSubmit = (data) => {
//     console.log(data);
//   };

//   return (
//     <div className="flex h-screen items-center justify-center">
//       <div className="relative border border-black rounded-lg p-6 shadow-xl px-20">
//         {/* close button */}
//         <Link
//           to={"/"}
//           className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
//         >
//           ✕
//         </Link>

//         <h3 className="font-bold text-lg">Signup</h3>

//         {/* yaha form tag add kiya */}
//         <form onSubmit={handleSubmit(onSubmit)}>
//           <div className="mt-4 space-y-2">
//             <span>Name</span>
//             <br />
//             <input
//               type="text"
//               placeholder="Enter your full name"
//               {...register("name", { required: true })}
//               className="input w-80 px-3 py-2 border rounded-md outline-none"
//             />
//             {errors.name && (
//               <p className="text-red-500 text-sm">Name is required</p>
//             )}
//           </div>

//           <div className="mt-4 space-y-2">
//             <span>Email</span>
//             <br />
//             <input
//               type="email"
//               placeholder="Enter your Email"
//               {...register("email", { required: true })}
//               className="input w-80 px-3 py-2 border rounded-md outline-none"
//             />
//             {errors.email && (
//               <p className="text-red-500 text-sm">Email is required</p>
//             )}
//           </div>

//           <div className="mt-4 space-y-2">
//             <span>Password</span>
//             <br />
//             <input
//               type="password"
//               placeholder="Enter your password"
//               {...register("password", { required: true })}
//               className="input w-80 px-3 py-2 border rounded-md outline-none"
//             />
//             {errors.password && (
//               <p className="text-red-500 text-sm">Password is required</p>
//             )}
//           </div>

//           <div className="flex justify-around mt-4">
//             {/* ab ye submit karega */}
//             <button
//               type="submit"
//               className="bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200"
//             >
//               Signup
//             </button>
//             <p>
//               Have account?{" "}
//               <button
//                 type="button"
//                 className="text-blue-500 underline cursor-pointer"
//                 onClick={() =>
//                   document.getElementById("my_modal_3").showModal()
//                 }
//               >
//                 Login
//               </button>
//               <Login />
//             </p>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Signup;





import React from "react";
import { Link } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="relative border border-black rounded-lg p-6 shadow-xl px-20">
        {/* close button */}
        <Link
          to={"/"}
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
        >
          ✕
        </Link>

        <h3 className="font-bold text-lg">Signup</h3>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Name */}
          <div className="mt-4 space-y-2">
            <span>Name</span>
            <br />
            <input
              type="text"
              placeholder="Enter your full name"
              {...register("name", { required: true })}
              className="input w-80 px-3 py-2 border rounded-md outline-none"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">Name is required</p>
            )}
          </div>

          {/* Email */}
          <div className="mt-4 space-y-2">
            <span>Email</span>
            <br />
            <input
              type="email"
              placeholder="Enter your Email"
              {...register("email", { required: true })}
              className="input w-80 px-3 py-2 border rounded-md outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">Email is required</p>
            )}
          </div>

          {/* Password */}
          <div className="mt-4 space-y-2">
            <span>Password</span>
            <br />
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", { required: true })}
              className="input w-80 px-3 py-2 border rounded-md outline-none"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">Password is required</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-around mt-4 items-center">
            <button
              type="submit"
              className="bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200"
            >
              Signup
            </button>

            <span>
              Have account?{" "}
              <button
                type="button"
                className="text-blue-500 underline cursor-pointer"
                onClick={() =>
                  document.getElementById("my_modal_3").showModal()
                }
              >
                Login
              </button>
            </span>
          </div>
        </form>
      </div>

      {/* Modal ko form ke <p> ke andar nahi rakhna */}
      <Login />
    </div>
  );
};

export default Signup;
