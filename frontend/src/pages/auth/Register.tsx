import {Button, Label, Modal, ModalBody, ModalHeader, TextInput} from "flowbite-react";
import type {ModalFunctionType} from "../../components/Navbar.tsx";
import {useState} from "react";
import { type MouseEvent } from "react";
import {api} from "../../helpers/api.ts";
import axios from "axios";

export function RegisterModal({openRegisterModal, onCloseRegisterModal} : ModalFunctionType ) {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [error, setError] = useState<string | null>(null)

    async function handleRegister(e: MouseEvent<HTMLButtonElement>) {
        e.preventDefault()
        if (!username || !email || !password || !confirmPassword) {
            setError("Please enter credentials")
            return
        }
        try{
            const response = await api.post("/auth/sign-up", {
                username, email, password, confirmPassword
            })
            if(response.data && response.data.success){
                setUsername("")
                setEmail("")
                setPassword("")
                setConfirmPassword("")
                if (onCloseRegisterModal) {
                    onCloseRegisterModal()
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
        <Modal show={openRegisterModal} size="md" onClose={onCloseRegisterModal} popup>
            <ModalHeader />
            <ModalBody>
                <div className="space-y-6">
                    <h3 className="text-xl font-medium text-gray-900">Create a new account</h3>
                    <p className="text-red-500 text-xs">{error}</p>
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="username">Username</Label>
                        </div>
                        <TextInput
                            id="username"
                            placeholder="enter username"
                            type="text"
                            value={username}
                            onChange={(event) => {
                                setUsername(event.target.value)
                                setError(null)
                            }}
                            required
                        />
                    </div>
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="email">Email Address</Label>
                        </div>
                        <TextInput
                            id="email"
                            placeholder="name@company.com"
                            type="email"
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
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="confirmPassword">Confirm Password</Label>
                        </div>
                        <TextInput
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={(event) => {
                                setConfirmPassword(event.target.value)
                                setError(null)
                            }}
                            placeholder="confirm password"
                            type="password" required
                        />
                    </div>
                    <div className="w-full">
                        <Button onClick={handleRegister} color="purple" className="w-full">Create an account</Button>
                    </div>
                </div>
            </ModalBody>
        </Modal>
    )
}