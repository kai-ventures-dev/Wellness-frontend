import React from "react";
import Layout from "../../components/layout/Layout";
import HealthActionTracking from "./HealthActionTracking";

const MyHealthJourney = () => {


  return (
    <>
    <Layout>
      <div className="container-fluid py-2 px-4">
        <HealthActionTracking/>
      </div>
    </Layout>
</>
     );
};

export default MyHealthJourney;
