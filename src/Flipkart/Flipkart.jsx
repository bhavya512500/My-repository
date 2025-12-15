import React, { useEffect } from "react";
import Product from "./Product";
import { getAllProducts } from "../Utility/ProductSlice";
import { useDispatch, useSelector } from "react-redux";
import Loading from "../Components/Loading";

const Flipkart = () => {
  const dispatch = useDispatch();
  const { productList, isLoading } = useSelector((state) => state.product);
  useEffect(() => {
    dispatch(getAllProducts());
  }, []);
  return (
    <div className="row p-5 ">
      {isLoading ? (
        <Loading/>
      ) : (
        productList.map((elm, ind) => <Product elm={elm} key={ind} />)
      )}
    </div>
  );
};

export default Flipkart;
