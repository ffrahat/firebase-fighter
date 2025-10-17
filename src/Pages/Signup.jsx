
import MyContainar from "../Layouts/MyContainar";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Firebase/Firebase.config";
import { toast } from "react-toastify";
import { Link } from "react-router";

const SignUp = () => {

  const handleSingUp = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        toast("Sign Up Succesfully !")
        e.target.reset()
      })
    .catch(err=> toast.error(err.message))
    
  }
  return (
    <MyContainar className={"min-h-lvh flex items-center justify-center"}>
      <div className="hero py-5 bg-[#4070F4] flex items-center md:flex-row flex-col-reverse min-h-[70vh] justify-center gap-4 h-full shadow-2xl rounded-xl">
        <div className=" flex-1 h-full">
          <form onSubmit={handleSingUp} className="p-5 w-full max-w-[350px] mx-auto space-y-4 bg-base-100 shadow rounded-md">
            <h1 className="text-center font-semibold text-2xl">
              Please Sing Up
            </h1>
            <div className="w-full">
              <label htmlFor="" className="w-full text-sm">
                Name
              </label>
              <input type="text" name="name" className="input" />
            </div>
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
              <Link to='/signin'>
                Already have an account ?{" "}
                <span className="text-blue-500">Sign In</span>
              </Link>
            </div>
            <div className="w-full">
              <input
                type="submit"
                value="Sing Up"
                className="btn w-full bg-[#4070F4] text-white"
              />
            </div>
          </form>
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

export default SignUp;
