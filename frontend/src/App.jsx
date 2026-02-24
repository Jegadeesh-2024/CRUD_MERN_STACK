import { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";
import {ToastContainer} from 'react-toastify'
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const App = () => {
  const BASE_URL = "http://localhost:5000";
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    course: "",
  });
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  // const [deleteId, setDeleteId] = useState(null);
  const handleUser = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const getUser = async () => {
    const response = await axios.get(`${BASE_URL}/`);
    setUsers(response.data.getMethod);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        // update:
        await axios.put(`${BASE_URL}/update/${editId}`, formData);
        toast.success("User Updated Successfully")
        setEditId(null);
      } else {
        // create:
        await axios.post(`${BASE_URL}/create`, formData);
        toast.success("User Created Successfully")
      }
      setFormData({ name: "", email: "", password: "",course:"" });
      getUser();
    } catch (error) {
      toast.error("Error")
      console.log(error);
    }
  };
  // / edit user
  const handleEdit = (user) => {
    setFormData({
      name: user.name,
      email: user.email,
      password: user.password,
      course: user.course,
    });
    setEditId(user._id);
  };

  // delete user
  const handleDelete = async (id) => {
    await axios.delete(`${BASE_URL}/delete/${id}`);
    toast.success("User Deleted 🗑️"); // ⭐ ADD HERE
    getUser();
  };
  useEffect(() => {
    getUser();
  }, []);
  return (
    <div className="crud-container">
      <ToastContainer/>
      <div className="form-section">
        <form action="" onSubmit={handleSubmit}>
          <h2>User Form</h2>
        <div className="input-group">
          <label htmlFor="">User Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleUser}
          />
        </div>
        <div className="input-group">
          <label htmlFor="">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleUser}
          />
        </div>
        <div className="input-group">
          <label htmlFor="">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleUser}
          />
        </div>
        <div className="input-group">
          <label htmlFor="">Course</label>
          <input
            type="text"
            name="course"
            value={formData.course}
            onChange={handleUser}
          />
        </div>
        <button type="submit" className="submit-btn">{editId ? "Update" : "Submit"}</button>
      </form>

      </div>
      
      
      {/* table format converting the user data */}
      <div className="table-section">
      <table className="crud-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Course</th>
            <th>Rewrite</th>
          </tr>
        </thead>
        <tbody>
          {users?.map((user) => (
        <tr key={user._id}>
          <td>{user.name}</td>
          <td>{user.email}</td>
          <td>{user.password}</td>
          <td>{user.course}</td>
          <td className="action-icons">
             <FaEdit
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => handleEdit(user)} className="edit"/>

          <FaTrash
            style={{ cursor: "pointer", color: "red" }}
            onClick={() => handleDelete(user._id)} />

          </td>
         
        </tr>
      ))}
          
        </tbody>
      </table>
      </div>

      
    </div>
  );
};

export default App;
