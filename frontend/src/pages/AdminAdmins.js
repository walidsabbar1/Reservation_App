import React, { useState, useEffect } from 'react';
import API from '../components/Api';
import '../assets/css/adminusers.css';

const AdminAdmins = () => {
  const [admins, setAdmins] = useState([]);
  const [filteredAdmins, setFilteredAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [adminToDelete, setAdminToDelete] = useState(null);
  const [editingAdminId, setEditingAdminId] = useState(null);
  const [editFormData, setEditFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    tele: '',
    mot_de_passe: ''
  });
  const [newAdmin, setNewAdmin] = useState({
    nom: '',
    prenom: '',
    email: '',
    tele: '',
    mot_de_passe: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const adminsPerPage = 4;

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
    setCurrentPage(1); // Reset to first page when search changes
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
    setEditingAdminId(admin.id_admin);
    setEditFormData({
      nom: admin.nom,
      prenom: admin.prenom,
      email: admin.email,
      tele: admin.tele,
      mot_de_passe: ''
    });
    setShowEditModal(true);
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
  const handleEditSubmit = async () => {
    try {
      const payload = Object.fromEntries(
        Object.entries(editFormData).filter(([_, v]) => v !== '')
      );
      
      const response = await API.put(`/admin/admins/${editingAdminId}`, payload);
      if (response.status === 200) {
        setShowEditModal(false);
        fetchAdmins();
      }
    } catch (err) {
      console.error('Update error:', err);
      alert(`Update failed: ${err.response?.data?.error || err.message}`);
    }
  };

  // Handle delete confirmation
  const confirmDelete = (adminId) => {
    setAdminToDelete(adminId);
    setShowDeleteModal(true);
  };

  // Handle delete
  const handleDelete = async () => {
    try {
      await API.delete(`/admin/admins/${adminToDelete}`);
      fetchAdmins();
    } catch (err) {
      console.error('Error deleting admin:', err);
    } finally {
      setShowDeleteModal(false);
      setAdminToDelete(null);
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
      setShowAddModal(false);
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

  // Calculate current admins for pagination
  const indexOfLastAdmin = currentPage * adminsPerPage;
  const indexOfFirstAdmin = indexOfLastAdmin - adminsPerPage;
  const currentAdmins = filteredAdmins.slice(indexOfFirstAdmin, indexOfLastAdmin);
  const totalPages = Math.ceil(filteredAdmins.length / adminsPerPage);

  // Pagination functions
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (page) => {
    setCurrentPage(page);
  };

  if (loading) return <div></div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <div className="admin-users-container">
      {/* Add Admin Modal */}
      {showAddModal && (
        <div className="edit-user-modal-container">
          <div className="edit-user-modal">
            <div className="modal-header">
              <h3>Ajouter un administrateur</h3>
              <button 
                className="modal-close-btn"
                onClick={() => {
                  setShowAddModal(false);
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
              <div className="form-row">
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
              </div>
              <div className="form-row">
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
              </div>
              <div className="form-row">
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
                <div className="form-group"></div>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="btn-cancel"
                onClick={() => {
                  setShowAddModal(false);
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
                className="btn-save"
                onClick={handleAddAdmin}
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Admin Modal */}
      {showEditModal && (
        <div className="edit-user-modal-container">
          <div className="edit-user-modal">
            <div className="modal-header">
              <h3>Modifier l'administrateur</h3>
              <button 
                className="modal-close-btn"
                onClick={() => setShowEditModal(false)}
              >
                <i className='bx bx-x'></i>
              </button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>Nom</label>
                  <input
                    type="text"
                    name="nom"
                    value={editFormData.nom}
                    onChange={handleEditFormChange}
                  />
                </div>
                <div className="form-group">
                  <label>Prénom</label>
                  <input
                    type="text"
                    name="prenom"
                    value={editFormData.prenom}
                    onChange={handleEditFormChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={editFormData.email}
                    onChange={handleEditFormChange}
                  />
                </div>
                <div className="form-group">
                  <label>Téléphone</label>
                  <input
                    type="text"
                    name="tele"
                    value={editFormData.tele}
                    onChange={handleEditFormChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Mot de passe (laisser vide pour ne pas changer)</label>
                  <input
                    type="password"
                    name="mot_de_passe"
                    value={editFormData.mot_de_passe}
                    onChange={handleEditFormChange}
                    placeholder="Nouveau mot de passe"
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="btn-cancel"
                onClick={() => setShowEditModal(false)}
              >
                Annuler
              </button>
              <button 
                className="btn-save"
                onClick={handleEditSubmit}
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="delete-confirmation-modal-container">
          <div className="delete-confirmation-modal">
            <div className="modal-header-supp">
              <h3>Confirmer la suppression</h3>
              <button 
                className="modal-close-btn"
                onClick={() => setShowDeleteModal(false)}
              >
                <i className='bx bx-x'></i>
              </button>
            </div>
            <div className="modal-body">
              <div className="delete-warning">
                <p>Êtes-vous sûr de vouloir supprimer cet administrateur? <br></br> 
                <i className='bx bxs-error'></i> <span> Cette action est irréversible.</span></p>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="btn-cancel"
                onClick={() => setShowDeleteModal(false)}
              >
                Annuler
              </button>
              <button 
                className="btn-delete-confirm"
                onClick={handleDelete}
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="main-admin-card">
        <div className="users-table-section">
          <div className="table-data">
            <div className="order">
              <div className="head">
                <h3>Administrateurs</h3>
                <div className="actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => setShowAddModal(true)}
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
              <table>
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Prénom</th>
                    <th>Email</th>
                    <th>Téléphone</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentAdmins.map(admin => (
                    <tr key={admin.id_admin}>
                      <td>{admin.nom}</td>
                      <td>{admin.prenom}</td>
                      <td>{admin.email}</td>
                      <td>{admin.tele}</td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="btn-edit"
                            onClick={() => handleEditClick(admin)}
                          >
                            <i className='bx bxs-edit'></i>
                          </button>
                          <button 
                            className="btn-delete"
                            onClick={() => confirmDelete(admin.id_admin)}
                          >
                            <i className='bx bxs-trash'></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination Controls */}
              <div className="pagination-container">
                <button 
                  onClick={prevPage} 
                  disabled={currentPage === 1}
                  className="pagination-btn"
                >
                  <i className='bx bx-chevron-left'></i>
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                  >
                    {page}
                  </button>
                ))}
                
                <button 
                  onClick={nextPage} 
                  disabled={currentPage === totalPages}
                  className="pagination-btn"
                >
                  <i className='bx bx-chevron-right'></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAdmins;