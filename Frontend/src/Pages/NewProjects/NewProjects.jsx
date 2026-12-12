
import React from "react";

import Breadcrumb from "../../Components/Breadcrumb/Breadcrumb";

import projectImage from "../../assets/page-title-about.webp";
import NewProjectsMain from "../../Components/NewProjectsMain/NewProjectsMain";

const NewProjects = () => {
  return (
    <div className="new-projects-page">

      <Breadcrumb
        title="New Projects"
        subtitle="Explore our latest projects, innovative developments and upcoming opportunities."
        image={projectImage}
      />

     <NewProjectsMain/>
     
    </div>
  );
};

export default NewProjects;
