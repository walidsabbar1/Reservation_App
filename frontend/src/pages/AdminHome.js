import React from 'react';
import { Link } from 'react-router-dom';

const AdminHome = () => {
  return (
    <>
      <div className="head-title">
            <div className="left">
              <h1>Dashboard</h1>
              <ul className="breadcrumb">
                <li>
                  <Link to="/admin">Dashboard</Link>
                </li>
                <li><i className='bx bx-chevron-right'></i></li>
                <li>
                  <Link className="active" to="/admin">Acceuil</Link>
                </li>
              </ul>
            </div>
            <Link to="#" className="btn-download">
              <i className='bx bxs-cloud-download bx-fade-down-hover'></i>
              <span className="text">Get PDF</span>
            </Link>
          </div>

          <ul className="box-info">
            <li>
              <i className='bx bxs-calendar-check'></i>
              <span className="text">
                <h3>1020</h3>
                <p>New Order</p>
              </span>
            </li>
            <li>
              <i className='bx bxs-group'></i>
              <span className="text">
                <h3>2834</h3>
                <p>Visitors</p>
              </span>
            </li>
            <li>
              <i className='bx bxs-dollar-circle'></i>
              <span className="text">
                <h3>N$2543.00</h3>
                <p>Total Sales</p>
              </span>
            </li>
          </ul>

          <div className="table-data">
            <div className="order">
              <div className="head">
                <h3>Recent Orders</h3>
                <i className='bx bx-search'></i>
                <i className='bx bx-filter'></i>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Date Order</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <img src="https://placehold.co/600x400/png" alt="User" />
                      <p>Micheal John</p>
                    </td>
                    <td>18-10-2021</td>
                    <td><span className="status completed">Completed</span></td>
                  </tr>
                  {/* Other table rows... */}
                </tbody>
              </table>
            </div>
            <div className="todo">
              <div className="head">
                <h3>Todos</h3>
                <i className='bx bx-plus icon'></i>
                <i className='bx bx-filter'></i>
              </div>
              <ul className="todo-list">
                <li className="completed">
                  <p>Check Inventory</p>
                  <i className='bx bx-dots-vertical-rounded'></i>
                </li>
                {/* Other todo items... */}
              </ul>
            </div>
          </div>
    </>
  );
};

export default AdminHome;