import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";

const studentInfo = {
  name: "",
  age: "",
  email: ""
};

const InfoForm = () => {
  const [formData, setFormData] = useState(studentInfo);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.age) {
      newErrors.age = "Age is required";
    } else if (!/^\d+$/.test(formData.age) || formData.age <= 0) {
      newErrors.age = "Enter a valid age";
    }
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    toast.success("Form submitted successfully");
    setSubmittedData(formData);
  };

  return (
    <>
      <Toaster />
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-100 to-blue-100 py-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center tracking-tight">Information Form</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full border ${errors.name ? 'border-red-400' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-100 p-3 rounded-lg outline-none transition placeholder-gray-400`}
                placeholder="Your name"
                autoComplete="off"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Age</label>
              <input
                name="age"
                value={formData.age}
                onChange={handleChange}
                className={`w-full border ${errors.age ? 'border-red-400' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-100 p-3 rounded-lg outline-none transition placeholder-gray-400`}
                placeholder="Your age"
                autoComplete="off"
              />
              {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full border ${errors.email ? 'border-red-400' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-100 p-3 rounded-lg outline-none transition placeholder-gray-400`}
                placeholder="you@example.com"
                autoComplete="off"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <button
              className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-lg shadow-md mt-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
              type="submit"
            >
              Submit
            </button>
          </form>
          {submittedData && (
            <div className="mt-6 p-4 border border-blue-100 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-700 mb-2">Submitted Data</h3>
              <pre className="text-gray-700 text-sm whitespace-pre-wrap">{JSON.stringify(submittedData, null, 2)}</pre>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default InfoForm;