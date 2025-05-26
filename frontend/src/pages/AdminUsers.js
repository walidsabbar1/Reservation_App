import React, { useState, useEffect } from 'react';
import API from '../components/Api';
import '../assets/css/adminusers.css'; 
import { jsPDF } from 'jspdf';
import autoTable from "jspdf-autotable";
import logoImage from '../assets/images/ofppt-logo.png';
import ExcelJS from 'exceljs';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    prenom: '',
    email: '',
    tele: ''
  });
  
  const [searchTerm, setSearchTerm] = useState('');
  const [exportDropdown, setExportDropdown] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 4;

  // Fetch users
  useEffect(() => {
    fetchUsers();
  }, []);

  // Filter users when search term changes
  useEffect(() => {
    const filtered = users.filter(user => 
      (user.name && user.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (user.prenom && user.prenom.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (user.email && user.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (user.tele && user.tele.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredUsers(filtered);
    setCurrentPage(1); // Reset to first page when search changes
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

  // Handle export to excel
  const handleExportExcel = async () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Utilisateurs');

    worksheet.addRow(['ID', 'Nom', 'Prénom', 'Email', 'Téléphone', 'Date Inscription']);
    
    const headerRow = worksheet.getRow(1);
    headerRow.eachCell((cell) => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: '3C91E6' } 
      };
      cell.font = {
        bold: true,
        color: { argb: 'FFFFFF' } 
      };
      cell.alignment = { horizontal: 'center' };
    });

    filteredUsers.forEach(user => {
      worksheet.addRow([
        user.id,
        user.name,
        user.prenom,
        user.email,
        user.tele,
        new Date(user.created_at).toLocaleDateString()
      ]);
    });

    worksheet.columns = [
      { width: 10 }, 
      { width: 15 }, 
      { width: 15 }, 
      { width: 30 },
      { width: 15 }, 
      { width: 15 }  
    ];

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `utilisateurs_${new Date().toISOString().slice(0, 10)}.xlsx`;
    a.click();
    setExportDropdown(false);
  };

  // Handle export to PDF
  const handleExportPDF = async () => {
    const doc = new jsPDF();
    
    doc.addImage(logoImage, 'PNG', 10, 10, 25, 15);

    const pageWidth = doc.internal.pageSize.getWidth();
    
    doc.setFontSize(18);
    const title = "Liste des Utilisateurs";
    const titleWidth = doc.getTextWidth(title);
    doc.text(title, (pageWidth - titleWidth) / 2, 30);
    
    doc.setFontSize(11);
    doc.setTextColor(100);
    const dateText = `Généré le: ${new Date().toLocaleDateString()}`;
    const dateWidth = doc.getTextWidth(dateText);
    doc.text(dateText, (pageWidth - dateWidth) / 2, 38);
    
    const tableData = filteredUsers.map(user => [
      user.id,
      user.name,
      user.prenom,
      user.email,
      user.tele,
      new Date(user.created_at).toLocaleDateString()
    ]);

    autoTable(doc, {
      head: [['ID', 'Nom', 'Prénom', 'Email', 'Téléphone', 'Date Inscription']],
      body: tableData,
      startY: 45, 
      styles: {
        cellPadding: 2,
        fontSize: 9,
        valign: 'middle',
        halign: 'left'
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245]
      },
      columnStyles: {
        0: { cellWidth: 10 }, 
        3: { cellWidth: 50 },
        5: { cellWidth: 25 }  
      }
    });
    
    doc.save(`utilisateurs_${new Date().toISOString().slice(0, 10)}.pdf`);
    setExportDropdown(false);
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle edit click - opens modal
  const handleEditClick = (user) => {
    setEditingUser(user);
    setEditFormData({
      name: user.name,
      prenom: user.prenom,
      email: user.email,
      tele: user.tele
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
      await API.put(`/admin/users/${editingUser.id}`, editFormData);
      setShowEditModal(false);
      fetchUsers(); 
    } catch (err) {
      console.error('Error updating user:', err);
    }
  };

  // Handle delete confirmation
  const confirmDelete = (userId) => {
    setUserToDelete(userId);
    setShowDeleteModal(true);
  };

  // Handle delete
  const handleDelete = async () => {
    try {
      await API.delete(`/admin/users/${userToDelete}`);
      fetchUsers(); 
    } catch (err) {
      console.error('Error deleting user:', err);
    } finally {
      setShowDeleteModal(false);
      setUserToDelete(null);
    }
  };

  // Calculate current users for pagination
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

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

  const getRandomStatus = () => {
    return Math.random() > 0.5 ? 'Active' : 'Inactive';
  };

  if (loading) return <div></div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <div className="admin-users-container">
      {/* Edit User Modal */}
      {showEditModal && (
        <div className="edit-user-modal-container">
          <div className="edit-user-modal">
            <div className="modal-header">
              <h3>Modifier l'utilisateur</h3>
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
                    name="name"
                    value={editFormData.name}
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
              <p>Êtes-vous sûr de vouloir supprimer cet utilisateur? <br></br>
              <i className='bx bxs-error'></i>   Cette action est irréversible.</p>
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

      {/* Static Stats Cards Row */}
      <div className="stats-cards-row">
        {/* Total Users Card */}
        <div className="stats-card">
          <div className="stats-content">
            <h4>Total Users</h4>
            <p className="stats-number">
              21,459
              <span className="stats-change positive">+29%</span>
            </p>
          </div>
          <div className="stats-icon">
            <i className='bx bx-user bx-md'></i>
          </div>
        </div>

        {/* Paid Users Card */}
        <div className="stats-card">
          <div className="stats-content">
            <h4>Paid Users</h4>
            <p className="stats-number">
              4,567
              <span className="stats-change positive">+18%</span>
            </p>
            <p className="stats-subtext">Last week analytics</p>
          </div>
          <div className="stats-icon">
            <i className='bx bx-credit-card bx-md'></i>
          </div>
        </div>

        {/* Active Users Card */}
        <div className="stats-card">
          <div className="stats-content">
            <h4>Active Users</h4>
            <p className="stats-number">
              19,860
              <span className="stats-change negative">-14%</span>
            </p>
            <p className="stats-subtext">Last week analytics</p>
          </div>
          <div className="stats-icon">
            <i className='bx bx-check-circle bx-md'></i>
          </div>
        </div>

        {/* Pending Users Card */}
        <div className="stats-card">
          <div className="stats-content">
            <h4>Pending Users</h4>
            <p className="stats-number">
              237
              <span className="stats-change positive">+42%</span>
            </p>
            <p className="stats-subtext">Last week analytics</p>
          </div>
          <div className="stats-icon">
            <i className='bx bx-time bx-md'></i>
          </div>
        </div>
      </div>
      
      {/* Users Table Section */}
      <div className="main-admin-card">
        <div className="users-table-section">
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
                  <div className="export-buttons">
                      <button 
                        className="export-btn excel"
                        onClick={handleExportExcel}
                      >
                        <i className='bx bxs-file'></i> Excel
                      </button>
                      <button 
                        className="export-btn pdf"
                        onClick={handleExportPDF}
                      >
                        <i className='bx bxs-file-pdf'></i> PDF
                      </button>
                    </div>
                </div>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Utilisateur</th>
                    <th>Téléphone</th>
                    <th>Statut</th>
                    <th>Date d'inscription</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentUsers.map(user => (
                    <tr key={user.id}>
                      <td>
                        <div className="user-info-cell">
                          <img 
                            src={`https://ui-avatars.com/api/?name=${user.name}+${user.prenom}&background=random`} 
                            alt={`${user.name} ${user.prenom}`}
                            className="user-avatar"
                          />
                          <div className="user-details">
                            <span className="user-name">{user.name} {user.prenom}</span>
                            <span className="user-email">{user.email}</span>
                          </div>
                        </div>
                      </td>
                      <td>{user.tele}</td>
                      <td>
                        <span className={`status-badge ${getRandomStatus() === 'Active' ? 'active' : 'inactive'}`}>
                          {getRandomStatus()}
                        </span>
                      </td>
                      <td>{new Date(user.created_at).toLocaleDateString()}</td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="btn-edit"
                            onClick={() => handleEditClick(user)}
                          >
                            <i className='bx bxs-edit'></i>
                          </button>
                          <button 
                            className="btn-delete"
                            onClick={() => confirmDelete(user.id)}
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

export default AdminUsers;