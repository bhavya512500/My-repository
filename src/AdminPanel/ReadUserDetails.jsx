import { useSelector } from "react-redux";

const ReadUserDetails = () => {
  const {user} = useSelector(state=>state.userSlice)
  const { name, image, email, age, address } = user;
  return (
    <div className="p-2">
      <div className="card text ">
        <img
          src={image}
          className="card-img-top rounded-circle mx-auto"
          alt="..."
          style={{ height: "250px", width: "250px" }}
        />
        <div className="card-body mx-3">
          <h5 className="card-title">Name: {name}</h5>
          <h5 className="card-text">Email Add. : {email}</h5>
          <h5 className="card-text">Age : {age}</h5>
          <h5 className="card-text">Address : {address}</h5>
        </div>
      </div>
    </div>
  );
};

export default ReadUserDetails;
