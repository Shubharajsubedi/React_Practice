
import { Link, useNavigate } from "react-router-dom"
import useLoginStore from "../store/LoginStore"


const NavbarForPages = () => {

    const loggingout = useLoginStore((state) => state.logout)

    
    const navigate = useNavigate()


   
    const handleLogout = () => {

       
        loggingout()

        navigate("/login")
    }


    return (

        <nav className="
            sticky
            top-0
            z-50
            w-full
            border-b
            border-gray-200
            bg-white
            shadow-sm
        ">

            <div className="
                mx-auto
                flex
                max-w-7xl
                items-center
                justify-between
                px-6
                py-4
            ">


           

                <div className="
                    text-xl
                    font-bold
                    text-purple-700
                ">
                    Login Authentication
                </div>
              
                <ul className="
                    hidden
                    items-center
                    gap-8
                    md:flex
                ">
                    


                    <li>
                        <Link
                            to="/getproducts"
                            className="
                                font-medium
                                text-gray-600
                                transition
                                hover:text-purple-700
                            "
                        >
                            Products
                        </Link>
                    </li>


                    <li>
                        <Link
                            to="/carts"
                            className="
                                font-medium
                                text-gray-600
                                transition
                                hover:text-purple-700
                            "
                        >
                           Cart
                        </Link>
                    </li>


                    <li>
                        <Link
                            to="/contactus"
                            className="
                                font-medium
                                text-gray-600
                                transition
                                hover:text-purple-700
                            "
                        >
                            Contact Us
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/setting"
                            className="
                                font-medium
                                text-gray-600
                                transition
                                hover:text-purple-700
                            "
                        >
                            Setting
                        </Link>
                    </li>

                </ul>


                {/* =========================
                    LOGOUT BUTTON
                ========================= */}

                <button
                    onClick={handleLogout}
                    className="
                        rounded-full
                        bg-purple-700
                        px-5
                        py-2
                        font-medium
                        text-white
                        shadow-sm
                        transition
                        hover:bg-purple-800
                        active:scale-95
                    "
                >
                    Logout
                </button>

            </div>

        </nav>
    )
}

export default NavbarForPages

