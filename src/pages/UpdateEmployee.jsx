import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { getEmployee, updateEmployee, errorMessage } from "../services/api";

function UpdateEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getEmployee(id);
        setEmployee(res.data);
      } catch (err) {
        setError(errorMessage(err, "Could not load the employee"));
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const handleSubmit = async (formData) => {
    setError("");
    try {
      await updateEmployee(id, formData);
      navigate("/employees");
    } catch (err) {
      setError(errorMessage(err, "Could not update the employee"));
    }
  };

  if (loading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border" role="status"></div>
        <p className="mt-2">Loading employee...</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-3">Update Employee</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      {employee && (
        <EmployeeForm
          initialData={employee}
          onSubmit={handleSubmit}
          submitLabel="Update Employee"
        />
      )}
    </div>
  );
}

export default UpdateEmployee;
