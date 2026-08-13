import React from "react";
import { Routes, Route } from "react-router";
import Form from "../Components/Form";
import Cart from "../Components/Cart";
import RecipeCards from "../Components/ReacipeCards";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Form />} />
      <Route path="/recipes" element={<RecipeCards />} />
      <Route path="/cart" element={<Cart />} >
      <Route path="greet" element={<h1>hello</h1>}>

      </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;