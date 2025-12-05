import { GoPlusCircle } from "react-icons/go";
import { AiOutlineFileAdd } from "react-icons/ai";
import {IoMdClose} from 'react-icons/io';
import React from "react"
import {
    TextInput,
    Label,
    Textarea, Button
} from "flowbite-react";
import {useRef, useState} from "react";
import {api} from "../../helpers/api.ts";
import { ToastContainer, toast } from 'react-toastify';
import axios from "axios";

export function PostRecipe(){
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [images, setImages] = useState<File[]>([]);
    const [tag, setTag] = useState("");
    const [cuisine, setCuisine] = useState("");
    const [mealType, setMealType] = useState("");
    const [tags, setTags] = useState<string[]>([]);
    const [cuisines, setCuisines] = useState<string[]>([]);
    const [mealTypes, setMealTypes] = useState<string[]>([]);
    const [cookingTime, setCookingTime] = useState("");
    const [preparationTime, setPreparationTime] = useState("");
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [error, setError] = useState<string|null>(null);

    const addMealType = () => {
        if(mealType){
            setMealTypes([...mealTypes, mealType]);
            setMealType("")
        }
    }
    const addCuisine = () => {
        if(cuisine){
            setCuisines([...cuisines, cuisine]);
            setCuisine("")
        }
    }
    const addTag = () => {
        if(tag){
            setTags([...tags, tag]);
            setTag("")
        }
    }
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newFile = e.target.files?.[0];
        if (newFile) {
            if (images.length < 5 && !images.some(img  => img.name === newFile.name)) {
                setImages([...images, newFile]);
            }
        }
    }
    const removeImage = (index: number)=> {
        setImages(images.filter((_,i) => i !== index))
        fileInputRef.current!.value = ""
    }
    const removeCuisine = (index: number) =>{
        setCuisines(cuisines.filter((_,i) => i !== index));
    }
    const removeMealType = (index: number) =>{
        setMealTypes(mealTypes.filter((_,i) => i !== index));
    }
    const removeTag = (index: number) =>{
        setTags(tags.filter((_,i) => i !== index));
    }
    const handlePosting = async(e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if(!name || !description || !cookingTime || !preparationTime || mealTypes.length < 1 || cuisines.length < 1 || tags.length < 1 || images.length < 1){
            setError("Fill in all fields");
            return;
        }
        const formData = new FormData();
        formData.append("name", name);
        formData.append("description", description);
        formData.append("cookingTime", cookingTime);
        formData.append("preparationTime", preparationTime);
        cuisines.forEach((cuisine) => formData.append("cuisines", cuisine));
        mealTypes.forEach((mealType) => formData.append("mealTypes", mealType));
        tags.forEach((tag) => formData.append("tags", tag));
        images.forEach((image) => formData.append("recipeImages", image));
        try{
            const res = await api.post("/recipes", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            if(res.data && res.data.success){
                setName("");
                setDescription("");
                setCookingTime("");
                setPreparationTime("");
                setTags([]);
                setCuisines([])
                setMealTypes([]);
                setImages([]);
                setError(null);
                toast("Recipe Posted Successfully");
            }
        } catch(e: unknown) {
            console.log(e);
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
        <>
            <h1 className="text-gray-700 text-xl sm:text-2xl font-semibold mb-8">Create a new recipe post</h1>
            <ToastContainer />
            <div className="space-y-6">
                <p className="text-sm text-red-600">{error}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="name">Recipe Name</Label>
                        </div>
                        <TextInput onChange={(e) => setName(e.target.value)} value={name} id="name" type="text" placeholder="Enter recipe name" required/>
                    </div>
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="cookT">Cooking Time</Label>
                        </div>
                        <TextInput onChange={(e) => setCookingTime(e.target.value)} value={cookingTime} id="cookT" type="text" placeholder="Enter cooking time" required/>
                    </div>
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="prepT">Preparation Time</Label>
                        </div>
                        <TextInput onChange={(e) => setPreparationTime(e.target.value)} value={preparationTime} id="prepT" type="text" placeholder="Enter preparation time" required/>
                    </div>
                </div>
                <div className="max-w-sm md:max-w-3xl">
                    <div className="mb-2 block">
                        <Label htmlFor="desc">Description</Label>
                    </div>
                    <Textarea onChange={(e) => setDescription(e.target.value)} value={description} id="desc" placeholder="Enter description" required rows={4}/>
                </div>
                <div className="space-y-2">
                    <div className="block">
                        <Label htmlFor="cuisine">Cuisines</Label>
                    </div>
                    {cuisines?.length > 0 &&
                        <div className="flex flex-wrap items-center gap-2">
                            {cuisines.map((cuisine, i) => (
                                <div key={i}
                                     className="group flex items-center gap-2 px-2 py-1 bg-yellow-300/90 rounded-xl shadow-sm border border-yellow-400 hover:bg-yellow-400 transition-all duration-200">
                                    <span className="text-sm font-medium text-gray-800">
                                      {cuisine}
                                    </span>
                                    <IoMdClose
                                        onClick={() => removeCuisine(i)}
                                        className="h-4 w-4 text-red-600 cursor-pointer transition duration-200 group-hover:text-red-700 hover:scale-110"
                                    />
                                </div>
                            ))}
                        </div>
                    }
                    <div className="flex items-center gap-2">
                        <TextInput className="w-sm md:w-2xl" onChange={e => setCuisine(e.target.value)} value={cuisine} onKeyDown={(e) => { if(e.key === "Enter") addCuisine() }} id="cuisine" type="text" placeholder="Enter cuisines" required/>
                        <button onClick={addCuisine}>
                            <GoPlusCircle className="text-3xl text-gray-600"/>
                        </button>
                    </div>
                </div>
                <div className="space-y-2">
                    <div className="block">
                        <Label htmlFor="mealType">Meal Types</Label>
                    </div>
                    {mealTypes?.length > 0 &&
                        <div className="flex flex-wrap items-center gap-2">
                            {mealTypes.map((mealType, i) => (
                                <div key={i}
                                     className="group flex items-center gap-2 px-2 py-1 bg-yellow-300/90 rounded-xl shadow-sm border border-yellow-400 hover:bg-yellow-400 transition-all duration-200">
                                    <span className="text-sm font-medium text-gray-800">
                                      {mealType}
                                    </span>
                                    <IoMdClose
                                        onClick={() => removeMealType(i)}
                                        className="h-4 w-4 text-red-600 cursor-pointer transition duration-200 group-hover:text-red-700 hover:scale-110"
                                    />
                                </div>
                            ))}
                        </div>
                    }
                    <div className="flex items-center gap-2">
                        <TextInput className="w-sm md:w-2xl" onChange={e => setMealType(e.target.value)} onKeyDown={(e) => { if(e.key === "Enter") addMealType() }} value={mealType} id="mealType"
                                   type="text" placeholder="Enter meal types" required/>
                        <button onClick={addMealType}>
                            <GoPlusCircle className="text-3xl text-gray-600"/>
                        </button>
                    </div>
                </div>
                <div className="space-y-2">
                    <div className="block">
                        <Label htmlFor="tag">Tags</Label>
                    </div>
                    {tags?.length > 0 &&
                        <div className="flex flex-wrap items-center gap-2">
                            {tags.map((tag, i) => (
                            <div key={i}
                                 className="group flex items-center gap-2 px-2 py-1 bg-yellow-300/90 rounded-xl shadow-sm border border-yellow-400 hover:bg-yellow-400 transition-all duration-200">
                                <span className="text-sm font-medium text-gray-800">
                                  {tag}
                                </span>
                                <IoMdClose
                                    onClick={() => removeTag(i)}
                                    className="h-4 w-4 text-red-600 cursor-pointer transition duration-200 group-hover:text-red-700 hover:scale-110"
                                />
                            </div>
                            ))}
                        </div>
                    }
                    <div className="flex items-center gap-2">
                        <TextInput className="w-sm md:w-2xl" onChange={e => setTag(e.target.value)} onKeyDown={(e) => { if(e.key === "Enter") addTag() }} value={tag} id="tag" type="text" placeholder="Enter tags" required/>
                        <button onClick={addTag}>
                            <GoPlusCircle className="text-3xl text-gray-600"/>
                        </button>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Recipe Images
                    </label>
                    <div className="flex items-center gap-4">
                        <div
                            className="rounded-lg border-2 border-gray-300 hover:border-cyan-500 bg-white shadow-sm p-2 w-26 transition-all duration-300 ease-in-out hover:scale-105">
                            <label
                                htmlFor="upload"
                                className="flex flex-col items-center gap-2 cursor-pointer"
                            >
                                <AiOutlineFileAdd className="text-3xl text-gray-400 transition-colors duration-200"/>
                                <span className="text-gray-600 text-sm font-medium transition-colors duration-200">
                                  Upload File
                                </span>
                            </label>
                            <input
                                id="upload"
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleFileChange}
                            />
                        </div>
                        <div className="flex items-center gap-1">
                            {Array.from(images).map((img, index) => (
                                <div key={index} className="relative h-24 w-24 group">
                                    <img
                                        key={index}
                                        src={URL.createObjectURL(img)}
                                        alt=""
                                        className="object-cover rounded h-full w-full"
                                    />
                                    <button
                                        onClick={() => removeImage(index)}
                                        type="button"
                                        className="absolute top-1 right-1 border border-gray-200 bg-red-500 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                    >
                                        <IoMdClose className="text-white"/>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <Button onClick={handlePosting} className="w-full">
                    Post
                </Button>
            </div>
        </>
    )
}