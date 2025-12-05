import {Button, Label, Modal, ModalBody, ModalHeader, TextInput} from "flowbite-react";
import type {ModalFunctionType} from "../../components/Navbar.tsx";
import {useState} from "react";
import { type MouseEvent } from "react";
import {api} from "../../helpers/api.ts";
import axios from "axios";
import {useAuth} from "../../context/AuthContext.tsx";

export function LoginModal({openLoginModal, onCloseLoginModal, setOpenRegisterModal} : ModalFunctionType ) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string | null>(null)
    const { setUser } = useAuth()

    async function handleLogin(e: MouseEvent<HTMLButtonElement>) {
        e.preventDefault()
        if (!email || !password) {
            setError("Please enter credentials")
            return
        }
        try{
            const response = await api.post("/auth/sign-in", {
                email, password
            })
            if(response.data && response.data.success){
                setUser(response.data.user)
                setEmail("")
                setPassword("")
                if (onCloseLoginModal) {
                    onCloseLoginModal()
                }
            }
        }  catch (e: unknown) {
            if (axios.isAxiosError(e)) {
                if (e.response?.data?.message) setError(e.response.data.message);
                else setError("Unexpected axios error");
            } else if (e instanceof Error) {
                setError(e.message);
            } else {
                setError("Unknown error occurred");
            }
        }
    }

    return (
        <Modal show={openLoginModal} size="md" onClose={onCloseLoginModal} popup>
            <ModalHeader />
            <ModalBody>
                <div className="space-y-6">
                    <h3 className="text-xl font-medium text-gray-900">Sign in to our platform</h3>
                    <p className="text-red-500 text-xs">{error}</p>
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="email">Email Address</Label>
                        </div>
                        <TextInput
                            id="email"
                            placeholder="name@company.com"
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value)
                                setError(null)
                            }}
                            required
                        />
                    </div>
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="password">Password</Label>
                        </div>
                        <TextInput
                            id="password"
                            value={password}
                            onChange={(event) => {
                                setPassword(event.target.value)
                                setError(null)
                            }}
                            placeholder="your password"
                            type="password" required
                        />
                    </div>
                    <div className="w-full">
                        <Button className="w-full" color="purple" onClick={handleLogin}>Log in to your account</Button>
                    </div>
                    <div className="flex justify-between text-sm font-medium text-gray-500 dark:text-gray-300">
                        Not registered?&nbsp;
                        <p onClick={() => {
                            if (setOpenRegisterModal) {
                                setOpenRegisterModal(true)
                            }
                            if (onCloseLoginModal) {
                                onCloseLoginModal()
                            }
                        } } className="text-primary-700 hover:underline cursor-pointer">
                            Create account
                        </p>
                    </div>
                </div>
            </ModalBody>
        </Modal>
    )
}