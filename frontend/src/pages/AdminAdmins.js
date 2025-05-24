import React, { useState, useEffect } from 'react';
import API from '../components/Api';

const AdminAdmins = () => {
  const [admins, setAdmins] = useState([]);
  const [filteredAdmins, setFilteredAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [editFormData, setEditFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    tele: '',
    mot_de_passe: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAdmin, setNewAdmin] = useState({
    nom: '',
    prenom: '',
    email: '',
    tele: '',
    mot_de_passe: ''
  });

  // Fetch admins
  useEffect(() => {
    fetchAdmins();
  }, []);

  // Filter admins when search term changes
  useEffect(() => {
    const filtered = admins.filter(admin => 
      admin.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.tele.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredAdmins(filtered);
  }, [searchTerm, admins]);

  const fetchAdmins = async () => {
    try {
      const response = await API.get('/admin/admins');
      setAdmins(response.data);
      setFilteredAdmins(response.data);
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
  const handleEditClick = (admin) => {
    setEditingAdmin(admin.id_admin);
    setEditFormData({
      nom: admin.nom,
      prenom: admin.prenom,
      email: admin.email,
      tele: admin.tele,
      mot_de_passe: ''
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
  const handleEditSubmit = async (adminId) => {
    try {
      // Create a clean payload excluding empty values
      const payload = Object.fromEntries(
        Object.entries(editFormData).filter(([_, v]) => v !== '')
      );
      
      const response = await API.put(`/admin/admins/${adminId}`, payload);
      if (response.status === 200) {
        setEditingAdmin(null);
        fetchAdmins();
      }
    } catch (err) {
      console.error('Update error details:', {
        status: err.response?.status,
        data: err.response?.data,
        config: err.config
      });
      alert(`Update failed: ${err.response?.data?.error || err.message}`);
    }
  };

  // Handle delete
  const handleDelete = async (adminId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet administrateur?')) {
      try {
        await API.delete(`/admin/admins/${adminId}`);
        fetchAdmins();
      } catch (err) {
        console.error('Error deleting admin:', err);
      }
    }
  };

  // Handle new admin form change
  const handleNewAdminChange = (e) => {
    const { name, value } = e.target;
    setNewAdmin({
      ...newAdmin,
      [name]: value
    });
  };

  // Handle new admin submit
  const handleAddAdmin = async () => {
    try {
      await API.post('/admin/admins', newAdmin);
      setShowAddForm(false);
      setNewAdmin({
        nom: '',
        prenom: '',
        email: '',
        tele: '',
        mot_de_passe: ''
      });
      fetchAdmins();
    } catch (err) {
      console.error('Error adding admin:', err);
      alert(`Error adding admin: ${err.response?.data?.error || err.message}`);
    }
  };

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <div className="table-data">
      <div className="order">
        <div className="head">
          <h3>Administrateurs</h3>
          <div className="actions">
            <button 
              className="btn btn-primary"
              onClick={() => setShowAddForm(true)}
            >
              <i className='bx bxs-plus-circle'></i>
              <span className="text">Ajouter</span>
            </button>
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

        {/* Add Admin Modal Popup */}
        {showAddForm && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h4>Ajouter un administrateur</h4>
                <button 
                  className="modal-close"
                  onClick={() => {
                    setShowAddForm(false);
                    setNewAdmin({
                      nom: '',
                      prenom: '',
                      email: '',
                      tele: '',
                      mot_de_passe: ''
                    });
                  }}
                >
                  <i className='bx bx-x'></i>
                </button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label>Nom</label>
                  <input
                    type="text"
                    name="nom"
                    value={newAdmin.nom}
                    onChange={handleNewAdminChange}
                    placeholder="Entrez le nom"
                  />
                </div>
                <div className="form-group">
                  <label>Prénom</label>
                  <input
                    type="text"
                    name="prenom"
                    value={newAdmin.prenom}
                    onChange={handleNewAdminChange}
                    placeholder="Entrez le prénom"
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={newAdmin.email}
                    onChange={handleNewAdminChange}
                    placeholder="Entrez l'email"
                  />
                </div>
                <div className="form-group">
                  <label>Téléphone</label>
                  <input
                    type="text"
                    name="tele"
                    value={newAdmin.tele}
                    onChange={handleNewAdminChange}
                    placeholder="Entrez le téléphone"
                  />
                </div>
                <div className="form-group">
                  <label>Mot de passe</label>
                  <input
                    type="password"
                    name="mot_de_passe"
                    value={newAdmin.mot_de_passe}
                    onChange={handleNewAdminChange}
                    placeholder="Entrez le mot de passe"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  className="btn btn-cancel"
                  onClick={() => {
                    setShowAddForm(false);
                    setNewAdmin({
                      nom: '',
                      prenom: '',
                      email: '',
                      tele: '',
                      mot_de_passe: ''
                    });
                  }}
                >
                  Annuler
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleAddAdmin}
                >
                  Enregistrer
                </button>
              </div>
            </div>
          </div>
        )}

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Email</th>
              <th>Téléphone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAdmins.map(admin => (
              <tr key={admin.id_admin}>
                <td>{admin.id_admin}</td>
                <td>
                  {editingAdmin === admin.id_admin ? (
                    <input
                      type="text"
                      name="nom"
                      value={editFormData.nom}
                      onChange={handleEditFormChange}
                    />
                  ) : (
                    admin.nom
                  )}
                </td>
                <td>
                  {editingAdmin === admin.id_admin ? (
                    <input
                      type="text"
                      name="prenom"
                      value={editFormData.prenom}
                      onChange={handleEditFormChange}
                    />
                  ) : (
                    admin.prenom
                  )}
                </td>
                <td>
                  {editingAdmin === admin.id_admin ? (
                    <input
                      type="email"
                      name="email"
                      value={editFormData.email}
                      onChange={handleEditFormChange}
                    />
                  ) : (
                    admin.email
                  )}
                </td>
                <td>
                  {editingAdmin === admin.id_admin ? (
                    <input
                      type="text"
                      name="tele"
                      value={editFormData.tele}
                      onChange={handleEditFormChange}
                    />
                  ) : (
                    admin.tele
                  )}
                </td>
                <td>
                  <div className="action-buttons">
                    {editingAdmin === admin.id_admin ? (
                      <>
                        <button 
                          className="btn-save"
                          onClick={() => handleEditSubmit(admin.id_admin)}
                        >
                          <i className='bx bxs-save'></i>
                        </button>
                        <button 
                          className="btn-cancel"
                          onClick={() => setEditingAdmin(null)}
                        >
                          <i className='bx bx-x'></i>
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          className="btn-edit"
                          onClick={() => handleEditClick(admin)}
                        >
                          <i className='bx bxs-edit'></i>
                        </button>
                        <button 
                          className="btn-delete"
                          onClick={() => handleDelete(admin.id_admin)}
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

export default AdminAdmins;