import React, { useState, useEffect } from 'react';
import Api from '../components/Api';
import { FiEdit, FiTrash2, FiPlus, FiX, FiClock, FiMapPin, FiDollarSign, FiUsers, FiInfo } from 'react-icons/fi';

const GererLocaux = () => {
  const [locaux, setLocaux] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [localToDelete, setLocalToDelete] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [newLocal, setNewLocal] = useState({
    name: '',
    description: '',
    category_id: '',
    capacity: '',
    price_per_hour: '',
    price_per_day: '',
    opening_time: '',
    closing_time: '',
    address: '',
    city: '',
    zip_code: '',
    latitude: '',
    longitude: '',
    is_active: true,
    image: ''
  });

  // Fetch all locaux
  useEffect(() => {
    const fetchLocaux = async () => {
      try {
        const response = await Api.get('/admin/locaux');
        setLocaux(response.data);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching locaux:', error);
        setIsLoading(false);
      }
    };

    fetchLocaux();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewLocal({
      ...newLocal,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Api.post('/admin/locaux', newLocal);
      setLocaux([...locaux, response.data]);
      resetForm();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error creating local:', error);
    }
  };

  const resetForm = () => {
    setNewLocal({
      name: '',
      description: '',
      category_id: '',
      capacity: '',
      price_per_hour: '',
      price_per_day: '',
      opening_time: '',
      closing_time: '',
      address: '',
      city: '',
      zip_code: '',
      latitude: '',
      longitude: '',
      is_active: true,
      image: ''
    });
  };

  const confirmDelete = (local) => {
    setLocalToDelete(local);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    try {
      await Api.delete(`/admin/locaux/${localToDelete.id}`);
      setLocaux(locaux.filter(local => local.id !== localToDelete.id));
      setIsDeleteModalOpen(false);
    } catch (error) {
      console.error('Error deleting local:', error);
    }
  };

  const filteredLocaux = locaux.filter(local => 
    local.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    local.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    local.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid py-4">
      {/* Header with Actions */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h1 className="h3 mb-0">Gestion des Locaux</h1>
                  <p className="mb-0 text-muted">Liste et gestion de tous les locaux disponibles</p>
                </div>
                <div className="d-flex gap-2">
                  <div className="input-group" style={{ width: '300px' }}>
                    <span className="input-group-text bg-white border-end-0">
                      <i className="bi bi-search"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control border-start-0"
                      placeholder="Rechercher..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn btn-primary d-flex align-items-center gap-2"
                  >
                    <FiPlus /> Ajouter
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="row">
          <div className="col-12">
            <div className="card shadow-sm border-0">
              <div className="card-body text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 mb-0">Chargement des locaux...</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && filteredLocaux.length === 0 && (
        <div className="row">
          <div className="col-12">
            <div className="card shadow-sm border-0">
              <div className="card-body text-center py-5">
                <FiInfo size={48} className="text-muted mb-3" />
                <h5 className="mb-2">Aucun local trouvé</h5>
                <p className="text-muted mb-4">Aucun local ne correspond à votre recherche ou la liste est vide.</p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn btn-primary d-flex align-items-center gap-2 mx-auto"
                >
                  <FiPlus /> Ajouter un local
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Locaux Grid */}
      {!isLoading && filteredLocaux.length > 0 && (
        <div className="row g-4">
          {filteredLocaux.map((local) => (
            <div key={local.id} className="col-12 col-md-6 col-lg-4 col-xl-3">
              <div className="card shadow-sm h-100 border-0 overflow-hidden">
                {local.image && (
                  <div className="position-relative" style={{ height: '180px', overflow: 'hidden' }}>
                    <img
                      src={local.image}
                      alt={local.name}
                      className="img-fluid w-100 h-100 object-fit-cover"
                    />
                    <span className={`position-absolute top-2 end-2 badge ${local.is_active ? 'bg-success' : 'bg-danger'}`}>
                      {local.is_active ? 'Actif' : 'Inactif'}
                    </span>
                  </div>
                )}
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title mb-0">{local.name}</h5>
                    <div className="dropdown">
                      <button
                        className="btn btn-sm btn-outline-secondary rounded-circle"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        <i className="bi bi-three-dots-vertical"></i>
                      </button>
                      <ul className="dropdown-menu dropdown-menu-end">
                        <li>
                          <button className="dropdown-item d-flex align-items-center gap-2">
                            <FiEdit size={14} /> Modifier
                          </button>
                        </li>
                        <li>
                          <button 
                            className="dropdown-item d-flex align-items-center gap-2 text-danger"
                            onClick={() => confirmDelete(local)}
                          >
                            <FiTrash2 size={14} /> Supprimer
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <p className="card-text text-muted small mb-3 line-clamp-2">{local.description}</p>
                  
                  <div className="mt-auto">
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      <span className="badge bg-light text-dark d-flex align-items-center gap-1">
                        <FiUsers size={14} /> {local.capacity || 'N/A'}
                      </span>
                      <span className="badge bg-light text-dark d-flex align-items-center gap-1">
                        <FiDollarSign size={14} /> {local.price_per_hour || '0'}€/h
                      </span>
                      <span className="badge bg-light text-dark d-flex align-items-center gap-1">
                        <FiClock size={14} /> {local.opening_time || '--:--'} - {local.closing_time || '--:--'}
                      </span>
                    </div>
                    
                    <div className="d-flex align-items-center text-muted small">
                      <FiMapPin size={14} className="me-1" />
                      <span>{local.address}, {local.city} {local.zip_code}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Local Modal */}
      <div className={`modal fade ${isModalOpen ? 'show d-block' : ''}`} tabIndex="-1" style={{ backgroundColor: isModalOpen ? 'rgba(0,0,0,0.5)' : '' }}>
        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title">Ajouter un nouveau local</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
              ></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Nom du local*</label>
                    <input
                      type="text"
                      name="name"
                      value={newLocal.name}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Catégorie ID*</label>
                    <input
                      type="number"
                      name="category_id"
                      value={newLocal.category_id}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Description</label>
                    <textarea
                      name="description"
                      value={newLocal.description}
                      onChange={handleInputChange}
                      className="form-control"
                      rows="3"
                    ></textarea>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Capacité</label>
                    <input
                      type="number"
                      name="capacity"
                      value={newLocal.capacity}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Prix par heure (€)</label>
                    <input
                      type="number"
                      name="price_per_hour"
                      value={newLocal.price_per_hour}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Prix par jour (€)</label>
                    <input
                      type="number"
                      name="price_per_day"
                      value={newLocal.price_per_day}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Heure d'ouverture</label>
                    <input
                      type="time"
                      name="opening_time"
                      value={newLocal.opening_time}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Heure de fermeture</label>
                    <input
                      type="time"
                      name="closing_time"
                      value={newLocal.closing_time}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Adresse</label>
                    <input
                      type="text"
                      name="address"
                      value={newLocal.address}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Ville</label>
                    <input
                      type="text"
                      name="city"
                      value={newLocal.city}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Code postal</label>
                    <input
                      type="text"
                      name="zip_code"
                      value={newLocal.zip_code}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Latitude</label>
                    <input
                      type="number"
                      step="0.000001"
                      name="latitude"
                      value={newLocal.latitude}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Longitude</label>
                    <input
                      type="number"
                      step="0.000001"
                      name="longitude"
                      value={newLocal.longitude}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">URL de l'image</label>
                    <input
                      type="url"
                      name="image"
                      value={newLocal.image}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-12">
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="is_active"
                        name="is_active"
                        checked={newLocal.is_active}
                        onChange={(e) => setNewLocal({...newLocal, is_active: e.target.checked})}
                      />
                      <label className="form-check-label" htmlFor="is_active">
                        Local actif
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer border-0">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => {
                    setIsModalOpen(false);
                    resetForm();
                  }}
                >
                  Annuler
                </button>
                <button type="submit" className="btn btn-primary">
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <div className={`modal fade ${isDeleteModalOpen ? 'show d-block' : ''}`} tabIndex="-1" style={{ backgroundColor: isDeleteModalOpen ? 'rgba(0,0,0,0.5)' : '' }}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title text-danger">Confirmer la suppression</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => setIsDeleteModalOpen(false)}
              ></button>
            </div>
            <div className="modal-body">
              <p>Êtes-vous sûr de vouloir supprimer le local <strong>{localToDelete?.name}</strong> ? Cette action est irréversible.</p>
            </div>
            <div className="modal-footer border-0">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setIsDeleteModalOpen(false)}
              >
                Annuler
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
              >
                Supprimer définitivement
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GererLocaux;