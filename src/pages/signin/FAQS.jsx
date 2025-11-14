import React from "react";
import Layout from "../../components/layout/Layout";
import FaqSection from "../../components/dashboard/FaqSection";
// import FaqSection_Dummy from "../../components/dashboard/FaqSection_Dummy";

const FAQS = () => {


  return (
    <>
    <Layout>
      <div className="container-fluid py-2 px-4">
        {" "}
        <FaqSection />
        {/* <FaqSection_Dummy/> */}
      </div>
    </Layout>
</>
     );
};

export default FAQS;
