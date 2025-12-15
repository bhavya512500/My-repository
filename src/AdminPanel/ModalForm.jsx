import { Button, FloatingLabel, Form, Modal } from "react-bootstrap";
import ReadUserDetails from "./ReadUserDetails";
import { useDispatch, useSelector } from "react-redux";
import {
  addUser,
  editUser,
  getSingleUser,
  handleClearForm,
  handleClose,
  handleUser,
} from "../Utility/UserSlice";

const ModalForm = () => {
  const dispatch = useDispatch();
  const { show, checkForm, user } = useSelector((state) => state.userSlice);
  const { name, email, address, image, age } = user;
  const handleSignUp = () => {
    if (checkForm == "Add") {
      dispatch(addUser(user));
    } else if (checkForm == "Edit") {
      dispatch(editUser(user));
    }
    dispatch(handleClose());
  };
  return (
    <>
      <Modal show={show} onHide={() => dispatch(handleClose())}>
        <Modal.Header closeButton>
          <Modal.Title>{checkForm} User</Modal.Title>
        </Modal.Header>
        {checkForm == "Add" || checkForm == "Edit" ? (
          <Modal.Body>
            <form action="">
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="floatingInputName"
                  placeholder="Mark"
                  name="name"
                  value={name}
                  onChange={(e) =>
                    dispatch(handleUser({ [e.target.name]: e.target.value }))
                  }
                />
                <label htmlFor="floatingInputName">Name</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="email"
                  className="form-control"
                  id="floatingInputEmail"
                  placeholder="name@example.com"
                  name="email"
                  value={email}
                  onChange={(e) =>
                    dispatch(handleUser({ [e.target.name]: e.target.value }))
                  }
                />
                <label htmlFor="floatingInputEmail">Email address</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="age"
                  className="form-control"
                  id="floatingInputAge"
                  placeholder="25"
                  name="age"
                  value={age}
                  onChange={(e) =>
                    dispatch(handleUser({ [e.target.name]: e.target.value }))
                  }
                />
                <label htmlFor="floatingInputAge">Age</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="address"
                  className="form-control"
                  id="floatingInputAddress"
                  placeholder=""
                  name="address"
                  value={address}
                  onChange={(e) =>
                    dispatch(handleUser({ [e.target.name]: e.target.value }))
                  }
                />
                <label htmlFor="floatingInputAddress">Address</label>
              </div>
              <div className="form-floating mb-1">
                <input
                  type=""
                  className="form-control"
                  id="floatingInputImage"
                  placeholder=""
                  name="image"
                  value={image}
                  onChange={(e) =>
                    dispatch(handleUser({ [e.target.name]: e.target.value }))
                  }
                />
                <label htmlFor="floatingInputImage">Image URL</label>
              </div>
            </form>
          </Modal.Body>
        ) : (
          <ReadUserDetails />
        )}
        <Modal.Footer>
          <Button variant="secondary" onClick={() => dispatch(handleClose())}>
            Close
          </Button>
          <Button variant="primary" onClick={() => dispatch(handleSignUp())}>
            {checkForm} User
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ModalForm;
