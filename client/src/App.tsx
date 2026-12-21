import Layout from "./components/layout/Layout.tsx";
import {Route, Routes} from "react-router";
import LoginPage from "./features/auth/pages/LoginPage.tsx";
import RegisterPage from "./features/auth/pages/RegisterPage.tsx";
import ProjectPage from "./features/projects/pages/ProjectPage.tsx";
import ProjectDetailsPage from "./features/projects/pages/ProjectDetailsPage.tsx";
import TaskDetailsPage from "./features/tasks/pages/TaskDetailsPage.tsx";
import PageNotFound from "./pages/PageNotFound.tsx";
import MyProfilePage from "./features/users/pages/MyProfilePage.tsx";
import ChangePasswordPage from "./features/users/pages/ChangePasswordPage.tsx";
import CreateTaskPage from "./features/tasks/pages/CreateTaskPage.tsx";


function App() {


  return (
    <>
        <Layout>
            <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="projects" element={<ProjectPage />} />
                <Route path="projects/:uuid" element={<ProjectDetailsPage />} />
                <Route path="projects/:uuid/tasks/new" element={<CreateTaskPage />} />
                <Route path="tasks/:uuid" element={<TaskDetailsPage />} />
                <Route path="profile" element={<MyProfilePage />} />
                <Route path="profile/password" element={<ChangePasswordPage />} />


                <Route path="*" element={<PageNotFound />} />
            </Routes>

        </Layout>
    </>
  )
}

export default App
