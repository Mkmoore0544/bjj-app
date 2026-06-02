import { useEffect, useState } from 'react';
import { getPositions } from '../services/api';

function Admin() {
  const [positions, setPositions] = useState([]);
  const [techniques, setTechniques] = useState([]);
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    position_id: '',
    name: '',
    category: '',
    difficulty: '',
    details: '',
  });

  useEffect(() => {
    loadPositions();
    loadTechniques();
    loadUsers();
  }, []);

  async function loadPositions() {
    const data = await getPositions();
    setPositions(data);
  }

  async function loadTechniques() {
    const response = await fetch('http://localhost:5000/api/techniques');
    const data = await response.json();
    setTechniques(data);
  }

  async function loadUsers() {
    const response = await fetch('http://localhost:5000/api/users');
    const data = await response.json();
    setUsers(data);
  }

  function handleChange(e) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const url = editingId
      ? `http://localhost:5000/api/techniques/${editingId}`
      : 'http://localhost:5000/api/techniques';

    const method = editingId ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      setMessage(data.message || 'Something went wrong');
      return;
    }

    setMessage(
      editingId
        ? 'Technique updated successfully'
        : 'Technique added successfully'
    );

    setFormData({
      position_id: '',
      name: '',
      category: '',
      difficulty: '',
      details: '',
    });

    setEditingId(null);
    loadTechniques();
  }

  function handleEdit(technique) {
    setEditingId(technique.id);

    setFormData({
      position_id: technique.position_id,
      name: technique.name,
      category: technique.category,
      difficulty: technique.difficulty,
      details: technique.details,
    });
  }

  async function handleDelete(id) {
    await fetch(`http://localhost:5000/api/techniques/${id}`, {
      method: 'DELETE',
    });

    setTechniques(techniques.filter((t) => t.id !== id));
  }

  function handleUserChange(index, field, value) {
    const updatedUsers = [...users];

    updatedUsers[index] = {
      ...updatedUsers[index],
      [field]: value,
    };

    setUsers(updatedUsers);
  }

  async function handleUserUpdate(user) {
    const response = await fetch(
      `http://localhost:5000/api/users/${user.id}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: user.username,
          role: user.role,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.error || 'User update failed');
      return;
    }

    alert('User updated successfully');
    loadUsers();
  }

  async function handleUserPasswordReset(userId) {
    const newPassword = prompt('Enter new password for this user:');

    if (!newPassword) return;

    const response = await fetch(
      `http://localhost:5000/api/users/${userId}/reset-password`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          newPassword,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.error || 'Password reset failed');
      return;
    }

    alert('Password reset successfully');
  }

  async function handleUserDelete(userId) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this user?'
    );

    if (!confirmDelete) return;

    const response = await fetch(
      `http://localhost:5000/api/users/${userId}`,
      {
        method: 'DELETE',
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.error || 'Delete failed');
      return;
    }

    alert('User deleted successfully');
    loadUsers();
  }

  return (
    <div style={{ padding: '24px' }}>
      <div style={cardStyle}>
        <h1 style={{ marginTop: 0 }}>Admin Panel</h1>
        <p>Add, edit, and delete BJJ techniques.</p>
      </div>

      <form onSubmit={handleSubmit} style={cardStyle}>
        <h2>{editingId ? 'Edit Technique' : 'Add Technique'}</h2>

        <label style={labelStyle}>Position</label>
        <select
          name="position_id"
          value={formData.position_id}
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="">Select Position</option>

          {positions.map((position) => (
            <option key={position.id} value={position.id}>
              {position.name}
            </option>
          ))}
        </select>

        <label style={labelStyle}>Technique Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Armbar, Kimura..."
          style={inputStyle}
        />

        <label style={labelStyle}>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="">Select Category</option>
          <option value="Submission">Submission</option>
          <option value="Sweep">Sweep</option>
          <option value="Escape">Escape</option>
          <option value="Pass">Pass</option>
          <option value="Transition">Transition</option>
        </select>

        <label style={labelStyle}>Difficulty</label>
        <select
          name="difficulty"
          value={formData.difficulty}
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="">Select Difficulty</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        <label style={labelStyle}>Details</label>
        <textarea
          name="details"
          value={formData.details}
          onChange={handleChange}
          placeholder="Technique details..."
          rows="6"
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>
          {editingId ? 'Update Technique' : 'Add Technique'}
        </button>

        {message && <p>{message}</p>}
      </form>

      <div style={cardStyle}>
        <h2>Existing Techniques</h2>

        {techniques.map((technique) => (
          <div key={technique.id} style={listItemStyle}>
            <h3>{technique.name}</h3>

            <p>
              <strong>Category:</strong> {technique.category}
            </p>

            <p>
              <strong>Difficulty:</strong> {technique.difficulty}
            </p>

            <p>{technique.details}</p>

            <button
              onClick={() => handleEdit(technique)}
              style={{
                ...buttonStyle,
                marginRight: '10px',
              }}
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(technique.id)}
              style={{
                ...buttonStyle,
                background: '#dc2626',
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <div style={cardStyle}>
        <h2>User Management</h2>

        {users.map((user, index) => (
          <div key={user.id} style={listItemStyle}>
            <p>
              <strong>User ID:</strong> {user.id}
            </p>

            <label style={labelStyle}>Username</label>
            <input
              value={user.username}
              onChange={(e) =>
                handleUserChange(index, 'username', e.target.value)
              }
              style={inputStyle}
            />

            <label style={labelStyle}>Role</label>
            <select
              value={user.role}
              onChange={(e) =>
                handleUserChange(index, 'role', e.target.value)
              }
              style={inputStyle}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button
              onClick={() => handleUserUpdate(user)}
              style={{
                ...buttonStyle,
                marginRight: '10px',
              }}
            >
              Save User
            </button>

            <button
              onClick={() => handleUserPasswordReset(user.id)}
              style={{
                ...buttonStyle,
                background: '#2563eb',
                marginRight: '10px',
              }}
            >
              Reset Password
            </button>

            <button
              onClick={() => handleUserDelete(user.id)}
              style={{
                ...buttonStyle,
                background: '#dc2626',
              }}
            >
              Delete User
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const cardStyle = {
  background: '#ffffff',
  borderRadius: '16px',
  padding: '24px',
  marginBottom: '20px',
};

const listItemStyle = {
  borderBottom: '1px solid #d1d5db',
  padding: '16px 0',
};

const labelStyle = {
  display: 'block',
  fontWeight: 'bold',
  marginBottom: '8px',
};

const inputStyle = {
  width: '100%',
  padding: '10px',
  borderRadius: '8px',
  border: '1px solid #d1d5db',
  marginBottom: '16px',
  boxSizing: 'border-box',
};

const buttonStyle = {
  background: '#111827',
  color: '#ffffff',
  border: 'none',
  borderRadius: '8px',
  padding: '10px 14px',
  cursor: 'pointer',
};

export default Admin;