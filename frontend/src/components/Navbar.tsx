import {
    Navbar,
    NavbarBrand,
    Button,
    Avatar,
    Dropdown,
    DropdownItem,
    NavbarCollapse,
    NavbarToggle, TextInput
} from 'flowbite-react'
import React, { useState} from "react";
import {LoginModal} from "../pages/auth/Login.tsx";
import {RegisterModal} from "../pages/auth/Register.tsx";
import {useAuth} from "../context/AuthContext.tsx";
import {Link} from "react-router";
import { HiSearch } from "react-icons/hi";

export type ModalFunctionType = {
    openLoginModal?: boolean;
    openRegisterModal?: boolean;
    onCloseLoginModal?: () => void;
    onCloseRegisterModal?: () => void;
    setOpenRegisterModal?: (close: boolean) => void;
}

type NavProps = {
    fetchRecipes: (searchTerm: string) => Promise<void>;
}

function NavbarComponent({ fetchRecipes } : NavProps) {
    const [openLoginModal, setOpenLoginModal] = useState(false);
    const [openRegisterModal, setOpenRegisterModal] = useState(false);
    const [searchInput, setSearchInput] = useState("");
    const {user} = useAuth()
    const [reset, setReset] = useState(false);
    console.log("search input", searchInput);

    function onCloseLoginModal() {
        setOpenLoginModal(false)
    }
    function onCloseRegisterModal() {
        setOpenRegisterModal(false)
    }
    function handleSearch(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'Enter') {
            fetchRecipes(searchInput).catch(e => console.error(e));
            setReset(true)
        }
    }
    function resetSearch() {
        setSearchInput("");
        fetchRecipes("").catch(err => console.error(err));
        setReset(false)
    }

    return (
        <div className="max-w-7xl mx-auto sticky top-0 z-50">
            <Navbar fluid rounded className="border-b border-b-gray-200">
                <NavbarBrand>
                    <span className="self-center whitespace-nowrap text-xl font-semibold">
                        Recipe App
                    </span>
                </NavbarBrand>
                <div className="flex md:order-2 gap-2">
                    {user ? (
                            <div>
                                <Dropdown dismissOnClick={false} arrowIcon={false} color="none" className="focus:ring-0 p-0"
                                          label={
                                              <div className="flex items-center gap-1 cursor-pointer">
                                                  <Avatar placeholderInitials={user.username.slice(0, 1).toUpperCase()}
                                                          rounded/>
                                                  <p className="hidden sm:block">{user.username}</p>
                                              </div>}>
                                    <DropdownItem className="min-w-28">
                                        <Link to="/dashboard">Dashboard</Link>
                                    </DropdownItem>
                                </Dropdown>
                            </div>
                        ) :
                        <Button color="purple" onClick={() => setOpenLoginModal(true)}>Sign in</Button>
                    }
                    <NavbarToggle/>
                </div>
                <NavbarCollapse>
                    <div className="max-w-md flex items-center gap-1.5">
                        <TextInput onKeyDown={handleSearch} onChange={(e) => setSearchInput(e.target.value)} type="search" value={searchInput} icon={HiSearch} placeholder="Search Recipes" required/>
                        {reset &&
                            <Button onClick={resetSearch} color="red">Reset</Button>
                        }
                    </div>
                </NavbarCollapse>
            </Navbar>
            <LoginModal onCloseLoginModal={onCloseLoginModal} openLoginModal={openLoginModal}
                        setOpenRegisterModal={setOpenRegisterModal}/>
            <RegisterModal onCloseRegisterModal={onCloseRegisterModal} openRegisterModal={openRegisterModal}/>
        </div>
    )
}

export default NavbarComponent