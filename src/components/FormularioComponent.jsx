import { useEffect } from "react";
import useForm from "../hooks/useForm";
import { useRef } from "react";

const FormularioComponent = () => {
  const focusRef = useRef();
  console.log(focusRef);
  const initialForm = {
    userName: "",
    email: "",
    password: "",
  };
  const { formState, userName, email, password, onInputChange } =
    useForm(initialForm);

  const onSubmitl = (event) => {
    event.preventDefault();
    console.log(formState);
  };

  useEffect(() => {
    focusRef.current.focus();
  }, []);

  return (
    <form onSubmit={onSubmitl}>
      <div className="form-group">
        <label htmlFor="userName" className="form-label">
          User Name
        </label>
        <input
          type="text"
          className="form-control"
          name="userName"
          placeholder="Enter your username"
          value={userName}
          onChange={onInputChange}
        />
      </div>
      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Email address
        </label>
        <input
          type="email"
          className="form-control"
          name="email"
          placeholder="Enter email"
          value={email}
          onChange={onInputChange}
        />
      </div>
      <div>
        <label htmlFor="password" className="form-label">
          Password
        </label>
        <input
          ref={focusRef}
          type="password"
          className="form-control"
          name="password"
          placeholder="Enter password"
          value={password}
          onChange={onInputChange}
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  );
};

export default FormularioComponent;
