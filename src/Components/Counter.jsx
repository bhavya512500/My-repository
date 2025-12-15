import React from "react";
import { decrement, increment, reset } from "../Utility/CounterSlice";
import { useDispatch, useSelector } from "react-redux";

const Counter = () => {
  const { count, method } = useSelector((state) => state.counterApp);
  const dispatch = useDispatch();
  return (
    <div className="row">
      <div className="col-6 border mx-auto text-center">
        <h1 className="text-warning">Counter App</h1>
        <h5>Method: {method}</h5>
        <h5>Count: {count}</h5>
        <button
          className="btn btn-success mx-2"
          onClick={() => dispatch(increment("increment"))}
        >
          Inc
        </button>
        <button
          className="btn btn-danger mx-2"
          onClick={() => dispatch(decrement("decrement"))}
        >
          Dec
        </button>
        <button
          className="btn btn-info mx-2"
          onClick={() => dispatch(reset("reset"))}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;
