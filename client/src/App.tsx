import { useState } from 'react'
import Header from "./components/layout/Header.tsx";
import Layout from "./components/layout/Layout.tsx";
import {Route, Routes} from "react-router";
import LoginPage from "./features/auth/pages/LoginPage.tsx";
import RegisterPage from "./features/auth/pages/RegisterPage.tsx";
import ProjectPage from "./features/projects/pages/ProjectPage.tsx";
import ProjectDetailsPage from "./features/projects/pages/ProjectDetailsPage.tsx";


function App() {


  return (
    <>
        <Layout>
            <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="projects" element={<ProjectPage />} />
                <Route path="projects/:uuid" element={<ProjectDetailsPage />} />
            </Routes>

        </Layout>
    </>
  )
}

export default App
