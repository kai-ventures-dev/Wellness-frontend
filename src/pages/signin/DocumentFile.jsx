import React, { useState, useEffect } from "react";
import Layout from "../../components/layout/Layout";
import UploadSection from "../../components/dashboard/UploadSection";
import axios from 'axios';
import { API_BASE_URL } from '../../utils/apiConfig';
import { handleAxiosTokenExpired } from '../../utils/chatService';

const DocumentFile = () => {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDocuments = async () => {
    const token = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
    
    if (!token) {
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.get(`${API_BASE_URL}/api/documents`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data.documents && Array.isArray(response.data.documents)) {
        const formattedDocs = response.data.documents.map(doc => ({
          id: doc.id || doc._id,
          name: doc.filename || doc.name,
          type: doc.contentType || doc.type || 'pdf',
          date: doc.uploadDate || doc.date || new Date().toLocaleDateString(),
          status: doc.status || 'Processed',
          storageUrl: doc.storageUrl || doc.url,
          extractedText: doc.extractedText || doc.text
        }));
        
        setDocuments(formattedDocs);
        setError(null);
      }
    } catch (error) {
      console.error('Error fetching documents:', error);
      
      // Check for token expired error
      const tokenExpiredError = handleAxiosTokenExpired(error);
      if (tokenExpiredError.code === 'TOKEN_EXPIRED') {
        alert('Logged in session expired! Please login again.');
        navigate('/signin');
        return;
      }
      
      setError('Failed to fetch documents');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteDocument = async (doc) => {
    const token = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
    
    try {
      await axios.delete(`${API_BASE_URL}/api/documents/${doc.id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      // Refresh the documents list after successful deletion
      fetchDocuments();
    } catch (error) {
      console.error('Error deleting document:', error);
      setError('Failed to delete document');
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  return (
    <Layout>
      <div className="container-fluid h-full overflow-y-auto">
        <div className="max-w-[1300px] mx-auto px-4 py-4 lg:px-6">
          {isLoading ? (
            <div className="flex justify-center items-center">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : error ? (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          ) : (
            <UploadSection 
              documents={documents}
              onDocumentsUpdate={fetchDocuments}
              onDeleteDocument={handleDeleteDocument}
            />
          )}
        </div>
      </div>
    </Layout>
  );
};

export default DocumentFile;
