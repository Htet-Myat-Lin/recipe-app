"use client"

import { Modal, ModalHeader, ModalBody, Carousel, Badge } from 'flowbite-react';
import type { IRecipe } from '../pages/Home.tsx';
import { HiClock, HiFire } from 'react-icons/hi';

type RecipeModalProps = {
  recipe: IRecipe | null;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
};

export function RecipeModal({ recipe, openModal, setOpenModal }: RecipeModalProps) {
  if (!recipe) return null;

  return (
    <Modal show={openModal} onClose={() => setOpenModal(false)} size="5xl">
      <ModalHeader className="border-b border-gray-200 pb-4">
        <span className="text-2xl font-bold text-gray-900">{recipe.name}</span>
      </ModalHeader>
      <ModalBody className="p-3">
        <div className="grid md:grid-cols-2 gap-0 md:gap-6">
          {/* Image Slider Section */}
          <div className="w-full">
            {recipe.images && recipe.images.length > 0 ? (
              <div className="h-64 md:h-96 w-full rounded-lg overflow-hidden">
                  <Carousel slide={true}>
                    {recipe.images.map((image, index) => (
                        <img
                          key={index}
                          src={`http://localhost:3000${image}`}
                          className="h-full w-full object-cover"
                          alt={`recipe-image-${image}`}
                        />
                    ))}
                  </Carousel>
              </div>
            ) : (
              <div className="h-64 md:h-96 bg-gray-200 rounded-t-lg md:rounded-lg flex items-center justify-center">
                <span className="text-gray-500">No images available</span>
              </div>
            )}
          </div>

          {/* Recipe Details Section */}
          <div className="px-4 md:px-6 py-4 space-y-4">
            {/* Time Information */}
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-2 text-gray-700">
                <HiClock className="w-5 h-5 text-purple-600" />
                <span className="font-medium">Prep: {recipe.preparationTime}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <HiFire className="w-5 h-5 text-orange-500" />
                <span className="font-medium">Cook: {recipe.cookingTime}</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Description</h4>
              <p className="text-gray-600 leading-relaxed">{recipe.description}</p>
            </div>

            {/* Cuisines */}
            {recipe.cuisines && recipe.cuisines.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Cuisines</h4>
                <div className="flex flex-wrap gap-2">
                  {recipe.cuisines.map((cuisine) => (
                    <Badge key={cuisine} color="warning" size="lg">
                      {cuisine}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Meal Types */}
            {recipe.mealTypes && recipe.mealTypes.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Meal Types</h4>
                <div className="flex flex-wrap gap-2">
                  {recipe.mealTypes.map((type) => (
                    <Badge key={type} color="success" size="lg">
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            {recipe.tags && recipe.tags.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {recipe.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Posted By */}
            {typeof recipe.userId === 'object' && recipe.userId.username && (
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Posted by:</span>{' '}
                  <span className="text-purple-600">{recipe.userId.username}</span>
                </p>
              </div>
            )}

            {/* Created Date */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Created: {new Date(recipe.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
}

