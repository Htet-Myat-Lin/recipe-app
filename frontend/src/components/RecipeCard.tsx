import { Card, Badge, Button } from 'flowbite-react';
import type { IRecipe } from "../pages/Home.tsx";
import { useState } from 'react';
import { RecipeModal } from './RecipeModal';
import { HiClock, HiFire, HiEye } from 'react-icons/hi';

type Recipe = {
    recipe: IRecipe;
}

function RecipeCard({ recipe }: Recipe) {
    const [openModal, setOpenModal] = useState(false);
    const mainImage = `http://localhost:3000${recipe.images[0]}`

    return (
        <>
            <Card 
                className="max-w-sm hover:shadow-2xl transition-all duration-300 group h-full flex flex-col cursor-pointer border border-gray-200 hover:border-purple-300"
                onClick={() => setOpenModal(true)}
            >
                {/* Image */}
                <div className="relative h-56 overflow-hidden rounded-t-lg group-hover:scale-[1.03] transition-transform duration-300">
                    <img
                        src={mainImage}
                        alt={recipe.name}
                        className="w-full h-full object-cover"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/900 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <HiEye className="w-12 h-12 text-white" />
                        </div>
                    </div>
                    {/* Time badges */}
                    <div className="absolute top-3 right-3 space-y-2 flex flex-col">
                        <Badge color="purple" size="sm" className="shadow-lg">
                            <HiClock className="w-3 h-3 mr-1" />
                            {recipe.preparationTime}
                        </Badge>
                        <Badge color="green" size="sm" className="shadow-lg">
                            <HiFire className="w-3 h-3 mr-1" />
                            {recipe.cookingTime}
                        </Badge>
                    </div>
                    {/* Image count badge */}
                    {recipe.images.length > 1 && (
                        <div className="absolute bottom-3 left-3">
                            <Badge color="gray" size="sm" className="shadow-lg">
                                {recipe.images.length} photos
                            </Badge>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col p-6">
                    <h5 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors">
                        {recipe.name}
                    </h5>

                    <p className="text-gray-600 mb-4 line-clamp-3 text-sm leading-relaxed">
                        {recipe.description}
                    </p>

                    {/* Cuisine & Meal Type Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                        {recipe.cuisines.slice(0, 2).map((cuisine) => (
                            <Badge key={cuisine} color="warning" size="sm">
                                {cuisine}
                            </Badge>
                        ))}
                        {recipe.mealTypes.slice(0, 2).map((type) => (
                            <Badge key={type} color="success" size="sm">
                                {type}
                            </Badge>
                        ))}
                    </div>

                    {/* Tags */}
                    {recipe.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-4">
                            {recipe.tags.slice(0, 3).map((tag) => (
                                <span 
                                    key={tag} 
                                    className="px-2.5 py-1 bg-purple-50 text-purple-700 text-xs rounded-full font-medium border border-purple-100"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Action Button */}
                    <Button
                        color="purple"
                        className="mt-auto group-hover:scale-105 transition-transform"
                        fullSized
                        onClick={(e) => {
                            e.stopPropagation();
                            setOpenModal(true);
                        }}
                    >
                        <HiEye className="w-4 h-4 mr-2" />
                        View Recipe
                    </Button>
                </div>
            </Card>
            <RecipeModal 
                recipe={recipe} 
                openModal={openModal} 
                setOpenModal={setOpenModal} 
            />
        </>
    );
}

export default RecipeCard;