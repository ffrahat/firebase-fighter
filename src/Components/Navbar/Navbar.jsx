import React from 'react';
import logo from '../../../public/vite.svg'
import { NavLink } from 'react-router';
import MyLink from '../../Layouts/MyLink';

const Navbar = () => {
    return (
        <header className='flex items-center justify-between py-2 px-10 shadow' >
            <div className="logo">
                <div className='flex items-center gap-2'>
                    <div className="icon">

                    </div>

                    <div className='w-[35px] h-[35px]'>
                        <img className='w-full h-full mx-auto' src={logo} alt="" />
                    </div>
                </div>
            </div>
            <nav className='flex items-center'>
                <ul className='md:flex hidden items-center space-x-10'>
                    <li>
                        <MyLink to={'/'} >Home</MyLink>
                    </li>
                    <li>
                        <MyLink to={'/about'} >About</MyLink>
                    </li>
                    <li>
                        <MyLink to={'/profile'} >Profile</MyLink>
                    </li>
                    <li>
                        <MyLink to={'/signup'} >SignUp</MyLink>
                    </li>
                    
                </ul>
            </nav>

            <button className='btn'> Login</button>
        </header>
    );
};

export default Navbar;