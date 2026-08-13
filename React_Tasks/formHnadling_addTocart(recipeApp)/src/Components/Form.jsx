
import React, { useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { MyContext } from "../Context/RecipeContext";
import { nanoid } from "nanoid";
import { toast } from "react-toastify";

const Form = () => {
  const { setRecipe, recipe, edit, setEdit } = useContext(MyContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  useEffect(() => {
    if (edit) {
      reset(edit);
    } else {
      reset({
        recipename: "",
        chefname: "",
        image: "",
        category: "",
        ingredients: "",
        type: "",
        price: "",
      });
    }
  }, [edit, reset]);


  function formData(data) {

    if (edit != null) {

      let updatedRecipe = recipe.map((elem) => {
        return elem.id === edit.id
          ? { ...data, id: edit.id }
          : elem;
      });

      setRecipe(updatedRecipe);

      localStorage.setItem(
        "recipeData",
        JSON.stringify(updatedRecipe)
      );

      toast.success("Recipe Updated Successfully!");

      setEdit(null);

    } 
    
    else {

      let getRecipe = [
        ...recipe,
        {
          ...data,
          id: nanoid(),
        },
      ];

      setRecipe(getRecipe);

      localStorage.setItem(
        "recipeData",
        JSON.stringify(getRecipe)
      );

      toast.success("Recipe Added Successfully!");
    }

    reset();
  }


  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-6">

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-3xl font-bold text-orange-600 text-center mb-2">
          Add New Recipe
        </h2>

        <p className="text-gray-500 text-center mb-8">
          Share your delicious recipe with everyone 🍽️
        </p>


        <form
          onSubmit={handleSubmit(formData)}
          className="flex flex-col gap-5"
        >


          {/* Recipe Name */}
          <input
            {...register("recipename", {
              required: "Recipe name is required",
              minLength: {
                value: 3,
                message: "Recipe name must be at least 3 characters",
              },
            })}
            type="text"
            placeholder="Recipe Name"
            className="border border-orange-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
          />

          {errors.recipename && (
            <p className="text-red-600">
              {errors.recipename.message} *
            </p>
          )}



          {/* Chef Name */}
          <input
            {...register("chefname", {
              required: "Chef name is required",
            })}
            type="text"
            placeholder="Chef Name"
            className="border border-orange-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
          />

          {errors.chefname && (
            <p className="text-red-600">
              {errors.chefname.message} *
            </p>
          )}



          {/* Image */}
          <input
            {...register("image", {
              required: "Image url is required",
            })}
            type="url"
            placeholder="Recipe Image URL"
            className="border border-orange-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
          />

          {errors.image && (
            <p className="text-red-600">
              {errors.image.message} *
            </p>
          )}



          {/* Category */}
          <select
            {...register("category", {
              required: "Category is required",
            })}
            className="border border-orange-200 rounded-lg px-4 py-3 outline-none bg-white focus:ring-2 focus:ring-orange-400"
          >

            <option value="">
              Select Category
            </option>

            <option value="breakfast">
              Breakfast
            </option>

            <option value="lunch">
              Lunch
            </option>

            <option value="dinner">
              Dinner
            </option>

            <option value="snacks">
              Snacks
            </option>

            <option value="dessert">
              Dessert
            </option>

            <option value="beverage">
              Beverage
            </option>

          </select>


          {errors.category && (
            <p className="text-red-600">
              {errors.category.message} *
            </p>
          )}



          {/* Ingredients */}
          <input
            {...register("ingredients", {
              required: "Ingredients is required",
            })}
            type="text"
            placeholder="Ingredients"
            className="border border-orange-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
          />

          {errors.ingredients && (
            <p className="text-red-600">
              {errors.ingredients.message} *
            </p>
          )}




          {/* Type */}
          <input
            {...register("type", {
              required: "Type is required",
            })}
            type="text"
            placeholder="Recipe Type (Veg / Non-Veg / Vegan)"
            className="border border-orange-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
          />

          {errors.type && (
            <p className="text-red-600">
              {errors.type.message} *
            </p>
          )}




          {/* Price */}
          <input
            {...register("price", {
              required: "Price is required",
              min: {
                value: 1,
                message: "Price must be greater than 0",
              },
            })}
            type="number"
            placeholder="Recipe Price (₹)"
            className="border border-orange-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
          />

          {errors.price && (
            <p className="text-red-600">
              {errors.price.message} *
            </p>
          )}




          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition"
          >
            {edit ? "Update Recipe" : "Add Recipe"}
          </button>


        </form>

      </div>

    </div>
  );
};

export default Form;