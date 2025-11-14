import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// Import the PDF SVG icon
import pdfIcon from '../../assets/pdf.svg';
import { useTheme } from '../../context/ThemeContext';
import axios from 'axios';
import { ImageIcon } from '../ChatIcons';
import ExtractedTextModal from './ExtractedTextModel';

const DocumentsTable = ({ documents = [], onRemoveDocument, isLoggedIn = false }) => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  
  // Use the documents prop directly
  const docs = documents;
  
  // Custom color to replace info
  const customColor = "#00B9ED";

  // Base styles
  const baseTextStyle = {
    fontFamily: "Roboto",
    fontWeight: 400,
    fontSize: "15px",
    lineHeight: "30px",
    letterSpacing: "0%",
    verticalAlign: "middle"
  };

  // Styles
  const styles = {
    heading: {
      fontFamily: "Roboto",
      fontWeight: 500,
      fontSize: "20px",
      lineHeight: "30px",
      letterSpacing: "0%",
      verticalAlign: "middle",
    },
    text: {
      ...baseTextStyle,
      color: theme === 'dark' ? '#e0e0e0' : 'inherit'
    },
    th: {
      ...baseTextStyle,
      backgroundColor: customColor, 
      color: "white",
      padding: "10px",
      borderBottom: "none"
    },
    link: {
      ...baseTextStyle,
      color: customColor,
      textDecoration: "none"
    }
  };

  // Function to open extracted text in modal
  const handleViewExtractedText = (extractedText) => {
    setSelectedText(extractedText);
    setIsModalOpen(true);
  };

  // Function to handle viewing a document in a new tab
  const handleViewDocument = (url) => {
    window.open(url || '#', '_blank');
  };

  // Handle document deletion
  const handleDeleteDocument = async (doc) => {
    if (window.confirm(`Are you sure you want to delete "${doc.name}"?`)) {
      setIsDeleting(true);
      try {
        await onRemoveDocument(doc);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  // Add this function to determine which icon to show
  const getFileIcon = (fileType) => {
    if (fileType.includes('pdf')) {
      return <img src={pdfIcon} alt="PDF" style={{ width: "20px", height: "20px" }} />;
    } else if (fileType.includes('image') || fileType.includes('png') || fileType.includes('jpg') || fileType.includes('jpeg')) {
      return <ImageIcon />;
    }
    return <img src={pdfIcon} alt="File" style={{ width: "20px", height: "20px" }} />;
  };

  return (
    <div className="documents-section pt-3">
      <div className="flex flex-col sm:flex-row justify-between items-center px-2  sm:px-0">
        <h4 className={`mb-2 sm:mb-0 ${theme === 'dark' ? 'text-white' : ''}`} style={styles.heading}>
          Your Documents
        </h4>
        <a href="#" style={styles.link}>View All</a>
      </div>
      
      {!documents.length ? (
        <div className={`text-center p-4 ${theme === 'dark' ? 'text-light' : 'text-muted'}`}>
          <i className="bi bi-file-earmark-text" style={{ fontSize: '3rem' }}></i>
          <p className="mt-3">No documents uploaded yet. Upload medical files to see them here.</p>
        </div>
      ) : (
        <div style={{
          paddingTop: "2px", 
          backgroundColor: theme === 'dark' ? '#212529' : "white", 
          borderRadius: "15px"
        }}>
          <div className="overflow-x-auto">
            <div className="table-responsive m-3" style={{borderRadius: "15px"}}>
              {/* Desktop and Tablet View */}
              <table className={`hidden sm:table w-full table-borderless rounded ${theme === 'dark' ? 'table-dark' : 'bg-white'}`}>
                <thead>
                  <tr>
                    <th style={styles.th}>File Name</th>
                    <th style={styles.th}>File Type</th>
                    <th style={styles.th}>Upload Date</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Storage URL</th>
                    <th style={styles.th}>Extract Text</th>
                    {isLoggedIn && <th style={styles.th}>Action</th>}
                  </tr>
                </thead>
                <tbody>
                  {docs.map((doc) => (
                    <tr key={doc.id} style={styles.text}>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="me-2" style={{ 
                            width: "40px", 
                            height: "40px", 
                            backgroundColor: theme === 'dark' ? '#333' : "#f8f8f8", 
                            borderRadius: "50%", 
                            display: "flex", 
                            justifyContent: "center", 
                            alignItems: "center" 
                          }}>
                            {getFileIcon(doc.type)}
                          </div>
                          {doc.name}
                        </div>
                      </td>
                      <td>{doc.type}</td>
                      <td>{doc.date}</td>
                      <td>{doc.status}</td>
                      <td>
                        <button 
                          className="btn btn-sm" 
                          style={styles.link} 
                          onClick={() => handleViewDocument(doc.storageUrl)}
                        >
                          View Document
                        </button>
                      </td>
                      <td>
                        <button 
                          className="btn btn-sm" 
                          style={styles.link} 
                          onClick={() => handleViewExtractedText(doc.extractedText)}
                        >
                          View Text
                        </button>
                      </td>
                      {isLoggedIn && (
                        <td>
                          <div className="flex">
                            {/* <button className={`btn btn-sm btn-link ${theme === 'dark' ? 'text-light' : 'text-secondary'}`}>
                              <i className="bi bi-pencil"></i>
                            </button> */}
                            <button 
                              className="btn btn-sm btn-link text-danger"
                              onClick={() => handleDeleteDocument(doc)}
                              disabled={isDeleting}
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Mobile View */}
              <div className="sm:hidden">
                {docs.map((doc) => (
                  <div 
                    key={doc.id}
                    className="bg-white rounded-lg shadow-sm mb-4 p-4"
                  >
                    <div className="flex items-center mb-3">
                      <div className="mr-3" style={{ 
                        width: "40px", 
                        height: "40px", 
                        backgroundColor: theme === 'dark' ? '#333' : "#f8f8f8", 
                        borderRadius: "50%", 
                        display: "flex", 
                        justifyContent: "center", 
                        alignItems: "center" 
                      }}>
                        {getFileIcon(doc.type)}
                      </div>
                      <div>
                        <div className="font-medium">{doc.name}</div>
                        <div className="text-sm text-gray-500">{doc.date}</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <button 
                        className="btn btn-sm w-full" 
                        style={styles.link}
                        onClick={() => handleViewDocument(doc.storageUrl)}
                      >
                        View Document
                      </button>
                      <button 
                        className="btn btn-sm w-full" 
                        style={styles.link}
                        onClick={() => handleViewExtractedText(doc.extractedText)}
                      >
                        View Text
                      </button>
                    </div>

                    {isLoggedIn && (
                      <div className="flex justify-end space-x-2">
                        <button className={`btn btn-sm btn-link ${theme === 'dark' ? 'text-light' : 'text-secondary'}`}>
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-link text-danger"
                          onClick={() => handleDeleteDocument(doc)}
                          disabled={isDeleting}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add the modal component */}
      <ExtractedTextModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        text={selectedText}
      />
    </div>
  );
};

export default DocumentsTable;