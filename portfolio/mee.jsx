import React, { useState } from "react";

const mee = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    tasks: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);

    setFormData({
      name: "",
      age: "",
      tasks: "",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">

        <h2 className="text-xl font-semibold text-center mb-4">
          To-Do
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 m-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <input
            type="text"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 m-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <input
            type="text"
            name="tasks"
            placeholder="Tasks"
            value={formData.tasks}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 m-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
          >
            Submit
          </button>

        </form>

        {submittedData && submittedData.map(data => {
          return(<div key={data.name} className="bg-gray-200 p-4 rounded-md mt-4">
            
            <ul><strong>Tasks:</strong> 
              <li>{data.tasks}</li>
            </ul>
          </div>)
        })}

      </div>
    </div>
  );
};

export default mee;