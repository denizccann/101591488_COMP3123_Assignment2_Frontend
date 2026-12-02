import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getEmployee, errorMessage, FILE_BASE } from "../services/api";

function ViewEmployee() {
  const { id } = useParams();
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

  if (loading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border" role="status"></div>
        <p className="mt-2">Loading employee...</p>
      </div>
    );
  }

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!employee) return null;

  const formatSalary = (salary) =>
    Number(salary).toLocaleString("en-CA", { style: "currency", currency: "CAD" });

  const formatDate = (date) => new Date(date).toLocaleDateString("en-CA");

  return (
    <div className="row justify-content-center">
      <div className="col-md-7">
        <div className="card">
          <div className="card-body">
            <div className="text-center mb-3">
              {employee.profile_picture ? (
                <img
                  src={FILE_BASE + employee.profile_picture}
                  alt={employee.first_name}
                  className="rounded"
                  style={{ width: "150px", height: "150px", objectFit: "cover" }}
                />
              ) : (
                <div className="text-muted">No profile picture</div>
              )}
              <h4 className="mt-2">
                {employee.first_name} {employee.last_name}
              </h4>
            </div>
            <table className="table">
              <tbody>
                <tr>
                  <th style={{ width: "40%" }}>Email</th>
                  <td>{employee.email}</td>
                </tr>
                <tr>
                  <th>Position</th>
                  <td>{employee.position}</td>
                </tr>
                <tr>
                  <th>Department</th>
                  <td>{employee.department}</td>
                </tr>
                <tr>
                  <th>Salary</th>
                  <td>{formatSalary(employee.salary)}</td>
                </tr>
                <tr>
                  <th>Date of Joining</th>
                  <td>{formatDate(employee.date_of_joining)}</td>
                </tr>
              </tbody>
            </table>
            <Link to="/employees" className="btn btn-secondary me-2">
              Back to List
            </Link>
            <Link to={`/employees/${employee._id}/edit`} className="btn btn-warning">
              Update
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewEmployee;
