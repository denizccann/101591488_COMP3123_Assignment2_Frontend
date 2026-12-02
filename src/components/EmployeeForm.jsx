import { useEffect, useState } from "react";
import { FILE_BASE } from "../services/api";

const emptyForm = {
  first_name: "",
  last_name: "",
  email: "",
  position: "",
  salary: "",
  date_of_joining: "",
  department: "",
};

// Shared form used by the Add and Update pages
function EmployeeForm({ initialData, onSubmit, submitLabel }) {
  const [form, setForm] = useState(emptyForm);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        first_name: initialData.first_name || "",
        last_name: initialData.last_name || "",
        email: initialData.email || "",
        position: initialData.position || "",
        salary: initialData.salary ?? "",
        date_of_joining: initialData.date_of_joining
          ? initialData.date_of_joining.slice(0, 10)
          : "",
        department: initialData.department || "",
      });
      if (initialData.profile_picture) {
        setPreview(FILE_BASE + initialData.profile_picture);
      }
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setErrors({ ...errors, profile_picture: "Only JPEG, PNG or WebP images are allowed" });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors({ ...errors, profile_picture: "Image must be smaller than 2 MB" });
      return;
    }
    setErrors({ ...errors, profile_picture: "" });
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.first_name.trim()) newErrors.first_name = "First name is required";
    if (!form.last_name.trim()) newErrors.last_name = "Last name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = "Enter a valid email";
    if (!form.position.trim()) newErrors.position = "Position is required";
    if (form.salary === "" || Number(form.salary) <= 0)
      newErrors.salary = "Salary must be a positive number";
    if (!form.date_of_joining) newErrors.date_of_joining = "Date of joining is required";
    if (!form.department.trim()) newErrors.department = "Department is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const formData = new FormData();
    Object.keys(form).forEach((key) => formData.append(key, form[key]));
    if (photo) formData.append("profile_picture", photo);

    setSaving(true);
    await onSubmit(formData);
    setSaving(false);
  };

  const field = (label, name, type = "text") => (
    <div className="col-md-6 mb-3">
      <label className="form-label" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className={`form-control ${errors[name] ? "is-invalid" : ""}`}
        value={form[name]}
        onChange={handleChange}
      />
      {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="row">
        {field("First Name", "first_name")}
        {field("Last Name", "last_name")}
        {field("Email", "email", "email")}
        {field("Position", "position")}
        {field("Salary", "salary", "number")}
        {field("Date of Joining", "date_of_joining", "date")}
        {field("Department", "department")}
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor="profile_picture">
            Profile Picture
          </label>
          <input
            id="profile_picture"
            name="profile_picture"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className={`form-control ${errors.profile_picture ? "is-invalid" : ""}`}
            onChange={handlePhoto}
          />
          {errors.profile_picture && (
            <div className="invalid-feedback">{errors.profile_picture}</div>
          )}
          {preview && (
            <img
              src={preview}
              alt="Profile preview"
              className="img-thumbnail mt-2"
              style={{ width: "120px", height: "120px", objectFit: "cover" }}
            />
          )}
        </div>
      </div>
      <button type="submit" className="btn btn-primary" disabled={saving}>
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default EmployeeForm;
