import React from "react";
import Layout from "../../components/layout/Layout";
import Profile from "./Profile";

const AccountSetting = () => {
  return (
    <Layout>
      <div className="container-fluid py-2 px-4">
        <Profile />
      </div>
    </Layout>
  );
};

export default AccountSetting;