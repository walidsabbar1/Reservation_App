import React from 'react'

function Testuser() {
  return (
    <div>
      <h1>Test User Page</h1>
      <p>This is a test user page.</p>
      <p>Only accessible by users with the 'user' role.</p>
      <p>Welcome to the user section of the application!</p>
      <p>Here you can find user-specific content and features.</p>
      <p>Enjoy your experience!</p>
      <p>If you have any questions, feel free to reach out to support.</p>
      <table className="table"> 
        <thead>
          <tr>
            <th>Column 1</th>
            <th>Column 2</th>
            <th>Column 3</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
            <td>Data 3</td>
          </tr>
          <tr>
            <td>Data 4</td>
            <td>Data 5</td>
            <td>Data 6</td>
          </tr>
          <tr>
            <td>Data 7</td>
            <td>Data 8</td>
            <td>Data 9</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Testuser