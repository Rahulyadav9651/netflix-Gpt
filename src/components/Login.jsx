import background from './image/back.jpg'

import Header from "./Header";
import { useState } from 'react';


const Login=()=>{
const [isSignInForm,setIsSignInform]= useState(true);

const toggleSignForm=()=>{
setIsSignInform(!isSignInForm);

};


    return(

<div><Header/>
<div className='absolute'>
<img src="https://localdstvinstaller.co.za/wp-content/uploads/2018/08/netflix.jpg" className='w-screen h-screen object-cover'></img>

</div>
<form className='absolute p-12 bg-black w-3/12 my-36 mx-auto right-0 left-0 text-white bg-opacity-80'>
<h1 className='font-bold text-3xl py-4'>{isSignInForm ? "Sign In" : "SignUp"}</h1>

{!isSignInForm &&<input type="text" placeholder='Full Name' className='py-4 my-4 w-full bg-gray-600'/>}


<input type="text" placeholder='Email Address' className='py-4 my-4 w-full bg-gray-600'/>
<input type="password" placeholder='Password' className='py-4 my-4 w-full bg-gray-600'/>
<button className='py-4 my-4 bg-red-700 w-full rounded-lg'>{isSignInForm ? "Sign" : "Sign Up"}</button>
<p className='py-6 cursor-pointer' onClick={toggleSignForm}>{isSignInForm ?"New to Netflix? Sign Up Now" : "Already registered? Sign In Now"}</p>
</form>

</div>




    )


}

export default Login;