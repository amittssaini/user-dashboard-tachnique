import axios from 'axios';
import React, { useEffect, useState } from 'react';
import UserCard from './UserCard';

const Dashboard = () => {
  const [userData, setUserData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // 10 cards per page

  const fetchUserData = async () => {
    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/users");
      setUserData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  // Frontend pagination calculation
  const totalPages = Math.ceil(userData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = userData.slice(indexOfFirstItem, indexOfLastItem);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  return (
    <>
      <div className="card-container" style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center",
        padding: "20px",
        backgroundColor: "#f5f5f5",
      }}>
        {currentItems.map(user => {
          const [firstName, ...rest] = user.name.split(" ");
          const lastName = rest.join(" ");
          return (
            <UserCard
              key={user.id}
              id={user.id}
              firstName={firstName}
              lastName={lastName}
              email={user.email}
              company={user.company?.name}
            />
          )
        })}
      </div>

      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <button onClick={handlePrevious} disabled={currentPage === 1}>Prev</button>
        <span style={{ margin: "0 10px" }}>Page {currentPage} of {totalPages}</span>
        <button onClick={handleNext} disabled={currentPage === totalPages}>Next</button>
      </div>
    </>
  );
};

export default Dashboard;
