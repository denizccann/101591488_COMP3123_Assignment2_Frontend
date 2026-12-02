import { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { createEmployee, errorMessage } from "../services/api";

function AddEmployee() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const handleSubmit = async (formData) => {
    setServerError("");
    try {
      await createEmployee(formData);
      navigate("/employees");
    } catch (err) {
      setServerError(errorMessage(err, "Could not add the employee"));
    }
  };

  return (
    <div>
      <h3 className="mb-3">Add Employee</h3>
      {serverError && <div className="alert alert-danger">{serverError}</div>}
      <EmployeeForm onSubmit={handleSubmit} submitLabel="Add Employee" />
    </div>
  );
}

export default AddEmployee;
