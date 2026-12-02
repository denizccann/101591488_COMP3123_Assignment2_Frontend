import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getEmployees,
  searchEmployees,
  deleteEmployee,
  errorMessage,
  FILE_BASE,
} from "../services/api";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState({ department: "", position: "" });
  const [searching, setSearching] = useState(false);

  const loadEmployees = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getEmployees();
      setEmployees(res.data);
    } catch (err) {
      setError(errorMessage(err, "Could not load employees"));
    }
    setLoading(false);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSearchChange = (e) => {
    setSearch({ ...search, [e.target.name]: e.target.value });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const params = {};
    if (search.department.trim()) params.department = search.department.trim();
    if (search.position.trim()) params.position = search.position.trim();
    if (Object.keys(params).length === 0) {
      loadEmployees();
      return;
    }
    setSearching(true);
    setError("");
    try {
      const res = await searchEmployees(params);
      setEmployees(res.data);
    } catch (err) {
      setError(errorMessage(err, "Search failed"));
    }
    setSearching(false);
  };

  const handleClear = () => {
    setSearch({ department: "", position: "" });
    loadEmployees();
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete employee ${name}?`)) return;
    try {
      await deleteEmployee(id);
      setEmployees(employees.filter((emp) => emp._id !== id));
    } catch (err) {
      setError(errorMessage(err, "Could not delete the employee"));
    }
  };

  const formatSalary = (salary) =>
    Number(salary).toLocaleString("en-CA", { style: "currency", currency: "CAD" });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Employee List</h3>
        <Link to="/employees/add" className="btn btn-success">
          Add Employee
        </Link>
      </div>

      <form className="row g-2 mb-3" onSubmit={handleSearch}>
        <div className="col-md-4">
          <input
            name="department"
            className="form-control"
            placeholder="Search by department"
            value={search.department}
            onChange={handleSearchChange}
          />
        </div>
        <div className="col-md-4">
          <input
            name="position"
            className="form-control"
            placeholder="Search by position"
            value={search.position}
            onChange={handleSearchChange}
          />
        </div>
        <div className="col-md-4">
          <button type="submit" className="btn btn-primary me-2" disabled={searching}>
            {searching ? "Searching..." : "Search"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleClear}>
            Clear
          </button>
        </div>
      </form>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div className="text-center py-4">
          <div className="spinner-border" role="status"></div>
          <p className="mt-2">Loading employees...</p>
        </div>
      ) : employees.length === 0 ? (
        <div className="alert alert-info">No employees yet.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>Picture</th>
                <th>Name</th>
                <th>Email</th>
                <th>Position</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp._id}>
                  <td>
                    {emp.profile_picture ? (
                      <img
                        src={FILE_BASE + emp.profile_picture}
                        alt={emp.first_name}
                        style={{ width: "45px", height: "45px", objectFit: "cover" }}
                        className="rounded"
                      />
                    ) : (
                      <span className="text-muted">No photo</span>
                    )}
                  </td>
                  <td>
                    {emp.first_name} {emp.last_name}
                  </td>
                  <td>{emp.email}</td>
                  <td>{emp.position}</td>
                  <td>{emp.department}</td>
                  <td>{formatSalary(emp.salary)}</td>
                  <td>
                    <Link
                      to={`/employees/${emp._id}`}
                      className="btn btn-info btn-sm me-1"
                    >
                      View
                    </Link>
                    <Link
                      to={`/employees/${emp._id}/edit`}
                      className="btn btn-warning btn-sm me-1"
                    >
                      Update
                    </Link>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(emp._id, `${emp.first_name} ${emp.last_name}`)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default EmployeeList;
