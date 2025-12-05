import NavbarComponent from "../components/Navbar.tsx";
import {useEffect, useState} from "react";
import {api} from "../helpers/api.ts";
import RecipeCard from "../components/RecipeCard.tsx";
import { Pagination } from "flowbite-react";

export interface IRecipe {
    _id: string;
    userId: string | { _id: string; username: string };
    name: string;
    description: string;
    images: Array<string>;
    cuisines: Array<string>;
    mealTypes: Array<string>;
    tags: Array<string>;
    preparationTime: string;
    cookingTime: string;
    readonly createdAt: Date;
    readonly updatedAt: Date;
}

export const Home = () => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    // const [totalCount, setTotalCount] = useState(0);
    const [totalPage, setTotalPage] = useState(0);
    const [currentPage, setCurrentPage] = useState<number>(1);

    const onPageChange = (page: number) => setCurrentPage(page);

    const fetchRecipes = async (searchTerm: string = "") => {
        try{
            setLoading(true);
            const response = await api.get(`/recipes?page=${currentPage}&search=${searchTerm}&limit=6`);
            if (response.data && response.data.success) {
                setRecipes(response.data.recipes);
                // setTotalCount(response.data.totalCount);
                setTotalPage(response.data.totalPage);
                setCurrentPage(response.data.currentPage);
            }
        } catch(e) {
            console.error("Fetching recipes...", e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchRecipes().catch(e => console.error(e));
    },[currentPage]);

    return (
        <>
            <NavbarComponent fetchRecipes={fetchRecipes} />
            <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
                {loading ? (
                    <div className="flex justify-center items-center h-96">
                        <div className="text-center">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
                            <span className="text-lg text-gray-600 block">Loading recipes...</span>
                        </div>
                    </div>
                ) : (
                    <div className="max-w-7xl mx-auto px-4 py-8">
                        {/* Header Section */}
                        <div className="mb-8 text-center">
                            <h1 className="text-4xl font-bold text-gray-900 mb-2">
                                Discover Amazing Recipes
                            </h1>
                            <p className="text-gray-600 text-lg">
                                Explore our collection of delicious recipes
                            </p>
                        </div>

                        {/* Recipe Grid */}
                        {recipes.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                                    {recipes.map((recipe: IRecipe) => (
                                        <RecipeCard recipe={recipe} key={recipe._id}/>
                                    ))}
                                </div>
                                {/* Pagination */}
                                {totalPage > 1 && (
                                    <div className="flex justify-end mt-8 px-1.5 sm:px-4">
                                        <Pagination 
                                            currentPage={currentPage} 
                                            totalPages={totalPage} 
                                            onPageChange={onPageChange}
                                            showIcons
                                        />
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-16">
                                <p className="text-gray-500 text-lg">No recipes found. Be the first to add one!</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </>
    )
}