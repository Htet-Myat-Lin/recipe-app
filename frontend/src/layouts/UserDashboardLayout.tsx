import {Avatar} from "flowbite-react";
import {useAuth} from "../context/AuthContext.tsx";
import {Link, Navigate, Outlet} from "react-router";
import {api} from "../helpers/api.ts";

export function UserDashboardLayout() {
    const { user, setUser } = useAuth()
    async function handleLogout() {
        const res = await api.get('/auth/sign-out')
        if (res.data && res.data.success) {
            setUser(null)
            return <Navigate to="/" state={{ setOpenLoginModal: true }} />
        }
    }
    return (
        <div className="flex">
            <nav
                className="bg-white shadow-md border-r border-gray-200 min-h-screen w-[65px] sm:w-[250px] px-2 py-6 sm:px-4 overflow-auto">
                <div className="px-1 sm:px-4">
                    <div className="flex items-center gap-1">
                        <Avatar placeholderInitials={user?.username.slice(0, 1).toUpperCase()} rounded/>
                        <p className="hidden sm:block font-semibold">{user?.username}</p>
                    </div>
                    <p className="hidden sm:block text-sm italic text-gray-400">{user?.email}</p>
                    <p className="block sm:hidden text-sm text-gray-400">{user?.username}</p>
                </div>
                <ul className="mt-5">
                    <li>
                        <Link to="/dashboard"
                           className="text-slate-800 font-medium hover:text-slate-900 text-[15px] flex items-center hover:bg-gray-100 rounded px-4 py-2 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                                 className="w-10 sm:w-[18px] sm:h-[18px] mr-0 sm:mr-3"
                                 viewBox="0 0 24 24">
                                <path
                                    d="M19.56 23.253H4.44a4.051 4.051 0 0 1-4.05-4.05v-9.115c0-1.317.648-2.56 1.728-3.315l7.56-5.292a4.062 4.062 0 0 1 4.644 0l7.56 5.292a4.056 4.056 0 0 1 1.728 3.315v9.115a4.051 4.051 0 0 1-4.05 4.05zM12 2.366a2.45 2.45 0 0 0-1.393.443l-7.56 5.292a2.433 2.433 0 0 0-1.037 1.987v9.115c0 1.34 1.09 2.43 2.43 2.43h15.12c1.34 0 2.43-1.09 2.43-2.43v-9.115c0-.788-.389-1.533-1.037-1.987l-7.56-5.292A2.438 2.438 0 0 0 12 2.377z"
                                    data-original="#000000"></path>
                                <path
                                    d="M16.32 23.253H7.68a.816.816 0 0 1-.81-.81v-5.4c0-2.83 2.3-5.13 5.13-5.13s5.13 2.3 5.13 5.13v5.4c0 .443-.367.81-.81.81zm-7.83-1.62h7.02v-4.59c0-1.933-1.577-3.51-3.51-3.51s-3.51 1.577-3.51 3.51z"
                                    data-original="#000000"></path>
                            </svg>
                            <span className="hidden sm:inline">Dashboard</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/recipes/post"
                           className="text-slate-800 font-medium hover:text-slate-900 text-[15px] flex items-center hover:bg-gray-100 rounded px-4 py-2 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                                 className="w-10 sm:w-[18px] sm:h-[18px] mr-0 sm:mr-3"
                                 viewBox="0 0 24 24">
                                <path
                                    d="M18 2c2.206 0 4 1.794 4 4v12c0 2.206-1.794 4-4 4H6c-2.206 0-4-1.794-4-4V6c0-2.206 1.794-4 4-4zm0-2H6a6 6 0 0 0-6 6v12a6 6 0 0 0 6 6h12a6 6 0 0 0 6-6V6a6 6 0 0 0-6-6z"
                                    data-original="#000000"/>
                                <path d="M12 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0v10a1 1 0 0 1-1 1z"
                                      data-original="#000000"/>
                                <path d="M6 12a1 1 0 0 1 1-1h10a1 1 0 0 1 0 2H7a1 1 0 0 1-1-1z"
                                      data-original="#000000"/>
                            </svg>
                            <span className="hidden sm:inline">Posts</span>
                        </Link>
                    </li>
                    <li>
                        <a href="javascript:void(0)"
                           className="text-slate-800 font-medium hover:text-slate-900 text-[15px] flex items-center hover:bg-gray-100 rounded px-4 py-2 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                                 className="w-10 sm:w-[18px] sm:h-[18px] mr-0 sm:mr-3"
                                 viewBox="0 0 512 512">
                                <path
                                    d="M437.02 74.98C388.668 26.63 324.379 0 256 0S123.332 26.629 74.98 74.98C26.63 123.332 0 187.621 0 256s26.629 132.668 74.98 181.02C123.332 485.37 187.621 512 256 512s132.668-26.629 181.02-74.98C485.37 388.668 512 324.379 512 256s-26.629-132.668-74.98-181.02zM111.105 429.297c8.454-72.735 70.989-128.89 144.895-128.89 38.96 0 75.598 15.179 103.156 42.734 23.281 23.285 37.965 53.687 41.742 86.152C361.641 462.172 311.094 482 256 482s-105.637-19.824-144.895-52.703zM256 269.507c-42.871 0-77.754-34.882-77.754-77.753C178.246 148.879 213.13 114 256 114s77.754 34.879 77.754 77.754c0 42.871-34.883 77.754-77.754 77.754zm170.719 134.427a175.9 175.9 0 0 0-46.352-82.004c-18.437-18.438-40.25-32.27-64.039-40.938 28.598-19.394 47.426-52.16 47.426-89.238C363.754 132.34 315.414 84 256 84s-107.754 48.34-107.754 107.754c0 37.098 18.844 69.875 47.465 89.266-21.887 7.976-42.14 20.308-59.566 36.542-25.235 23.5-42.758 53.465-50.883 86.348C50.852 364.242 30 312.512 30 256 30 131.383 131.383 30 256 30s226 101.383 226 226c0 56.523-20.86 108.266-55.281 147.934zm0 0"
                                    data-original="#000000"/>
                            </svg>
                            <span className="hidden sm:inline">Profile</span>
                        </a>
                    </li>
                    <li>
                        <Link to="/"
                           className="text-slate-800 font-medium hover:text-slate-900 text-[15px] flex hover:bg-gray-100 rounded px-4 py-2 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                 fill="currentColor"
                                 className="w-10 sm:w-[18px] sm:h-[18px] mr-0 sm:mr-3"
                                 viewBox="0 0 6.35 6.35">
                                <path
                                    d="M4.762 1.588a.265.265 0 0 0-.375 0L1.905 3.968a.265.265 0 0 0 0 .375l2.482 2.38a.265.265 0 0 0 .375-.375L2.463 4.156l2.302-2.21a.265.265 0 0 0 0-.375z"/>
                            </svg>
                            <span className="hidden sm:inline">Back</span>
                        </Link>
                    </li>
                    <li onClick={handleLogout}>
                        <a href="javascript:void(0)"
                           className="text-slate-800 font-medium hover:text-slate-900 text-[15px] flex items-center hover:bg-gray-100 rounded px-4 py-2 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                                 className="w-10 sm:w-[18px] sm:h-[18px] mr-0 sm:mr-3"
                                 viewBox="0 0 6.35 6.35">
                                <path
                                    d="M3.172.53a.265.266 0 0 0-.262.268v2.127a.265.266 0 0 0 .53 0V.798A.265.266 0 0 0 3.172.53zm1.544.532a.265.266 0 0 0-.026 0 .265.266 0 0 0-.147.47c.459.391.749.973.749 1.626 0 1.18-.944 2.131-2.116 2.131A2.12 2.12 0 0 1 1.06 3.16c0-.65.286-1.228.74-1.62a.265.266 0 1 0-.344-.404A2.667 2.667 0 0 0 .53 3.158a2.66 2.66 0 0 0 2.647 2.663 2.657 2.657 0 0 0 2.645-2.663c0-.812-.363-1.542-.936-2.03a.265.266 0 0 0-.17-.066z"
                                    data-original="#000000"/>
                            </svg>
                            <span className="hidden sm:inline">Logout</span>
                        </a>
                    </li>
                </ul>
            </nav>
            <main className="p-3">
                <Outlet/>
            </main>
        </div>
    );
}