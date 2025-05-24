import React, { useState, useEffect } from 'react';
import API from '../components/Api';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    prenom: '',
    email: '',
    tele: ''
  });
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch users
  useEffect(() => {
    fetchUsers();
  }, []);

  // Filter users when search term changes
  useEffect(() => {
    const filtered = users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.tele.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  const fetchUsers = async () => {
    try {
      const response = await API.get('/admin/users');
      setUsers(response.data);
      setFilteredUsers(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle edit click
  const handleEditClick = (user) => {
    setEditingUser(user.id);
    setEditFormData({
      name: user.name,
      prenom: user.prenom,
      email: user.email,
      tele: user.tele
    });
  };

  // Handle edit form change
  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({
      ...editFormData,
      [name]: value
    });
  };

  // Handle edit submit
  const handleEditSubmit = async (userId) => {
    try {
      await API.put(`/admin/users/${userId}`, editFormData);
      setEditingUser(null);
      fetchUsers(); 
    } catch (err) {
      console.error('Error updating user:', err);
    }
  };

  // Handle delete
  const handleDelete = async (userId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur?')) {
      try {
        await API.delete(`/admin/users/${userId}`);
        fetchUsers(); 
      } catch (err) {
        console.error('Error deleting user:', err);
      }
    }
  };

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <div className="table-data">
      <div className="order">
        <div className="head">
          <h3>Utilisateurs</h3>
          <div className="actions">
            <div className="search-box">
              <i className='bx bx-search'></i>
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Email</th>
              <th>Téléphone</th>
              <th>Date d'inscription</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>
                  {editingUser === user.id ? (
                    <input
                      type="text"
                      name="name"
                      value={editFormData.name}
                      onChange={handleEditFormChange}
                    />
                  ) : (
                    user.name
                  )}
                </td>
                <td>
                  {editingUser === user.id ? (
                    <input
                      type="text"
                      name="prenom"
                      value={editFormData.prenom}
                      onChange={handleEditFormChange}
                    />
                  ) : (
                    user.prenom
                  )}
                </td>
                <td>
                  {editingUser === user.id ? (
                    <input
                      type="email"
                      name="email"
                      value={editFormData.email}
                      onChange={handleEditFormChange}
                    />
                  ) : (
                    user.email
                  )}
                </td>
                <td>
                  {editingUser === user.id ? (
                    <input
                      type="text"
                      name="tele"
                      value={editFormData.tele}
                      onChange={handleEditFormChange}
                    />
                  ) : (
                    user.tele
                  )}
                </td>
                <td>{new Date(user.created_at).toLocaleDateString()}</td>
                <td>
                  <div className="action-buttons">
                    {editingUser === user.id ? (
                      <>
                        <button 
                          className="btn-save"
                          onClick={() => handleEditSubmit(user.id)}
                        >
                          <i className='bx bxs-save'></i>
                        </button>
                        <button 
                          className="btn-cancel"
                          onClick={() => setEditingUser(null)}
                        >
                          <i className='bx bx-x'></i>
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          className="btn-edit"
                          onClick={() => handleEditClick(user)}
                        >
                          <i className='bx bxs-edit'></i>
                        </button>
                        <button 
                          className="btn-delete"
                          onClick={() => handleDelete(user.id)}
                        >
                          <i className='bx bxs-trash'></i>
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;