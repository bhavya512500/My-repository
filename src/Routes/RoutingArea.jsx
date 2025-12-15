import React from "react";
import { BrowserRouter, createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "../App";
import Flipkart from "../Flipkart/Flipkart";
import NotFound from "../Flipkart/NotFound";
import Admin from "../AdminPanel/Admin";

const RoutingArea = () => {
  const ways = createBrowserRouter([
    {
      path: "/",
      element: <App />,children:[
        {path:"/",element:<Flipkart/>},
        {path:"/admin",element:<Admin/>}
      ]
    },
    {
      path:"/*", element:<NotFound/>
    }
  ]);
  return <RouterProvider router={ways}></RouterProvider>;
};

export default RoutingArea;
