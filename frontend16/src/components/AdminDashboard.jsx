import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [hospitalRequests, setHospitalRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check if admin is logged in
    const admin = localStorage.getItem('admin');
    if (!admin) {
      navigate('/login');
      return;
    }

    fetchHospitalRequests();
  }, [navigate]);

  const fetchHospitalRequests = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/hospital-requests');
      const data = await response.json();
      if (response.ok) {
        setHospitalRequests(data);
      } else {
        setError(data.error || 'Failed to fetch hospital requests');
      }
    } catch (err) {
      console.error('Error fetching hospital requests:', err);
      setError('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (requestId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/hospital-requests/${requestId}/approve`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (response.ok) {
        // Refresh the list
        fetchHospitalRequests();
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to approve request');
      }
    } catch (err) {
      setError('Error connecting to server');
    }
  };

  const handleReject = async (requestId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/hospital-requests/${requestId}/reject`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (response.ok) {
        // Refresh the list
        fetchHospitalRequests();
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to reject request');
      }
    } catch (err) {
      setError('Error connecting to server');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Hospital Registration Requests</h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="grid gap-6">
          {hospitalRequests.map((request) => (
            <div key={request._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">{request.hospitalName}</h2>
                  <div className="space-y-2">
                    <p><span className="font-medium">Email:</span> {request.email}</p>
                    <p><span className="font-medium">Phone:</span> {request.phone}</p>
                    <p><span className="font-medium">Hospital Type:</span> {request.hospitalType}</p>
                    <p><span className="font-medium">Year Established:</span> {request.year}</p>
                    <p><span className="font-medium">Number of Beds:</span> {request.beds}</p>
                    <p><span className="font-medium">Specialties:</span> {request.specialties && request.specialties.join(', ')}</p>
                    <p><span className="font-medium">Registration Number:</span> {request.regNumber}</p>
                    <p><span className="font-medium">GST Number:</span> {request.gstNumber || 'Not provided'}</p>
                    <p><span className="font-medium">Address:</span> {request.address}</p>
                    <p><span className="font-medium">City:</span> {request.city}</p>
                    <p><span className="font-medium">State:</span> {request.state}</p>
                    <p><span className="font-medium">Pincode:</span> {request.pincode}</p>
                    <p><span className="font-medium">Maps URL:</span> {request.mapsUrl ? <a href={request.mapsUrl} target="_blank" rel="noopener noreferrer">{request.mapsUrl}</a> : 'Not provided'}</p>
                    <p><span className="font-medium">Status:</span> <span className={`px-2 py-1 rounded text-sm ${
                      request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      request.status === 'approved' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>{request.status}</span></p>
                    <p><span className="font-medium">Created At:</span> {new Date(request.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="mb-4 w-full">
                    <h3 className="font-medium mb-2">Registration Certificate</h3>
                    {request.regCertificate && (
                      <img
                        src={request.regCertificate}
                        alt="Registration Certificate"
                        className="w-48 h-48 object-contain rounded-lg border border-gray-200"
                      />
                    )}
                  </div>
                  {request.otherLicenses && request.otherLicenses.length > 0 && (
                    <div className="mb-4 w-full">
                      <h3 className="font-medium mb-2">Additional Licenses</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {request.otherLicenses.map((license, index) => (
                          <img
                            key={index}
                            src={license}
                            alt={`License ${index + 1}`}
                            className="w-24 h-24 object-contain rounded-lg border border-gray-200"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  {request.status === 'pending' && (
                    <div className="flex gap-4 mt-4">
                      <button
                        onClick={() => handleApprove(request._id)}
                        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(request._id)}
                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {hospitalRequests.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              No pending hospital requests
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 