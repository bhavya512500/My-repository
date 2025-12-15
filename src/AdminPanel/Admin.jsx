import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, getAllUsers, getSingleUser, handleCheckForm, handleShow } from "../Utility/UserSlice";
import Loading from "../Components/Loading";

const Admin = () => {
  const dispatch = useDispatch();
  const { isLoading, userList } = useSelector((state) => state.userSlice);
  useEffect(() => {
    dispatch(getAllUsers());
  }, []);

  const handleDelete = (id) => {
    dispatch(deleteUser(id));
  };

  const handleEdit = (id)=>{
    dispatch(handleShow())
    dispatch(handleCheckForm("Edit"))
    dispatch(getSingleUser(id))
  }

  const handleRead = (id)=>{
    dispatch(handleCheckForm("Read"))
    dispatch(handleShow())
    dispatch(getSingleUser(id))
  }
  return (
    <div className="px-3 py-3">
      <table className="table table-hover g-2 table-responsive text-center">
        <thead>
          <tr>
            <th scope="col">Sr.No.</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Age</th>
            <th scope="col">Photo</th>
            <th scope="col">Address</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody className="align-middle table-group-divider">
          {isLoading ? (
            <tr>
              <td colSpan={7}>
                <Loading />
              </td>
            </tr>
          ) : (
            userList.map((elm, ind) => {
              const { name, age, address, image, email, id } = elm;

              return (
                <tr key={elm.id}>
                  <th scope="row">{ind + 1}</th>
                  <td>{name}</td>
                  <td>{email}</td>
                  <td>{age}</td>
                  <td>
                    <img src={image} alt="" width={130} />
                  </td>
                  <td>{address}</td>
                  <td>
                    <div className="btn-group">
                      <button
                        className="btn btn-success"
                        onClick={() => handleEdit(id)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(id)}
                      >
                        Delete
                      </button>
                      <button
                        className="btn btn-warning"
                        onClick={() => handleRead(id)}
                      >
                        Read
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Admin;
