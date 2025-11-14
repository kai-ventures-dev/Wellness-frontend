import React from "react";
import Layout from "../components/layout/Layout";
import WelcomeSection from "../components/dashboard/WelcomeSection";
import UploadSection from "../components/dashboard/UploadSection";
import DocumentsTable from "../components/dashboard/DocumentsTable";

const Dashboard = () => {
  const userName = "Jaffar"; // This could come from user context or props

  return (
    <Layout>
      <div className="container-fluid py-2 px-4">
        {" "}
        {/* Reduced py-4 to py-2 */}
        <WelcomeSection userName={userName} />
        <UploadSection />
        {/* <DocumentsTable /> */}
      </div>
    </Layout>
  );
};

export default Dashboard;
