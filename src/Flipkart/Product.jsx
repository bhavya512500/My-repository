import React from "react";
import { useSelector } from "react-redux";

const Product = ({ elm: { image, title, description, price, category } }) => {
  return (
    <div className="col-lg-3 col-md-6">
      <div className="card my-3" style={{ height: "75vh" }}>
        <img
          src={image}
          className="card-img-top p-2 mx-auto rounded rounded-4"
          alt="..."
          style={{ width: "150px", height: "150px" }}
        />
        <div className="card-body d-flex align-content-center flex-column position-relative gap-1 ">
          <h5 className="card-title overflow-hidden" style={{ height: "7vh" }}>
            {title}
          </h5>
          <h6 className="card-title"> Category:{category} </h6>
          <p
            className="card-text "
            style={{ height: "7vh", overflow: "hidden" }}
          >
            {description}
          </p>
          <h6>Price: {price}$</h6>
          <div className="position-absolute bottom-0 mb-3 d-flex align-self-center gap-3 justify-content-md-between ">
            <button href="#" className="btn btn-primary ">
              Buy Now
            </button>
            <button href="#" className="btn btn-warning ">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
