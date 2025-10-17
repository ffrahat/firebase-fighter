import { Link } from "react-router";
import MyContainar from "../Layouts/MyContainar";
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { auth } from "../Firebase/Firebase.config";
import { toast } from "react-toastify";
import { useState } from "react";

const Signin = () => {
  const [user, setUser] = useState(null);

  const handleSignIn = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    signInWithEmailAndPassword(auth, email, password)
      .then((res) => {
          toast.success("LogIn Succesfully!");
        
          setUser(res.user);
      })
      .catch((err) => toast.error(err.message));
    };

    
    const handleLogOut = () => {
        signOut(auth)
            .then(() => {
                toast("Sign Out ...!")
                setUser(null)
            })
        .catch(err=> toast(err.message))
    }


    const googleProvider = new GoogleAuthProvider();
    const handleGoogleLogin = () => {
        signInWithPopup(auth, googleProvider)
            .then((res) => {
                setUser(res.user)
                toast("Signed In")
            })
        .catch(err=> toast(err.message))
    }
  return (
    <MyContainar className={"min-h-lvh flex items-center justify-center"}>
      <div className="hero py-5 bg-[#4070F4] flex items-center md:flex-row flex-col-reverse min-h-[70vh] justify-center gap-4 h-full shadow-2xl rounded-xl">
        <div className=" flex-1 h-full">
          <div className="p-5 w-full max-w-[350px] mx-auto bg-base-100 shadow rounded-md">
            {!user && (
              <div>
                <form onSubmit={handleSignIn} className=" space-y-4">
                  <h1 className="text-center font-semibold text-2xl">
                    Please Sing In
                  </h1>
                  <div className="w-full">
                    <label htmlFor="" className="w-full text-sm">
                      Email
                    </label>
                    <input type="text" name="email" className="input" />
                  </div>
                  <div className="w-full">
                    <label htmlFor="" className="w-full text-sm">
                      Password
                    </label>
                    <input type="text" name="password" className="input" />
                  </div>
                  <div className=" text-sm">
                    <Link to="/signup">
                      Don't have an account ?{" "}
                      <span className="text-blue-500">Sign Up</span>
                    </Link>
                  </div>
                  <div className="w-full">
                    <input
                      type="submit"
                      value="Sing In"
                      className="btn w-full bg-[#4070F4] text-white"
                    />
                  </div>
                </form>

                <div className="text-center font-sm text-gray-400">
                  <p>Or</p>
                </div>

                <button onClick={handleGoogleLogin} className="btn w-full bg-white text-black border-[#e5e5e5]">
                  <svg
                    aria-label="Google logo"
                    width="16"
                    height="16"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                  >
                    <g>
                      <path d="m0 0H512V512H0" fill="#fff"></path>
                      <path
                        fill="#34a853"
                        d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                      ></path>
                      <path
                        fill="#4285f4"
                        d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                      ></path>
                      <path
                        fill="#fbbc02"
                        d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                      ></path>
                      <path
                        fill="#ea4335"
                        d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                      ></path>
                    </g>
                  </svg>
                  Login with Google
                </button>
              </div>
                      )}
                      
                      {
                          user &&
                          <div className="flex items-center flex-col space-y-4">
                                  <div>
                                      <img className="border w-[50px] h-[50px] mx-auto rounded-full mb-2" src={user.photoURL} alt="" referrerPolicy="no-referrer"/>
                                        <p> Email : {user.email}</p>
                                  </div>

                                  <button onClick={handleLogOut} className="btn w-full bg-[#4070F4] text-white">LogOut</button>
                          </div>
                      }
          </div>
        </div>

        <div className="flex-1 h-full flex flex-col text-white space-y-5 px-5">
          <h1 className="font-bold md:text-5xl text-4xl">
            Beautiful SignUp <br /> Form
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam enim
            perferendis non quod cum consectetur animi, natus ipsa iure. Animi.
          </p>
        </div>
      </div>
    </MyContainar>
  );
};

export default Signin;
