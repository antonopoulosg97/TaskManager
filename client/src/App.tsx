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
import EditTaskPage from "./features/tasks/pages/EditTaskPage.tsx";
import CreateProjectPage from "./features/projects/pages/CreateProjectPage.tsx";
import EditProjectPage from "./features/projects/pages/EditProjectPage.tsx";
import UserProfilePage from "./features/users/pages/UserProfilePage.tsx";
import ProtectedRoute from "./features/auth/components/ProtectedRoute.tsx";
import UsersPage from "./features/users/pages/UsersPage.tsx";



function App() {


  return (
    <>
        <Layout>
            <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="projects">
                        <Route index element={<ProjectPage />} />
                        <Route path="new" element={<CreateProjectPage />} />
                        <Route path=":uuid" element={<ProjectDetailsPage />} />
                        <Route path=":uuid/edit" element={<EditProjectPage />} />
                        <Route path=":uuid/tasks/new" element={<CreateTaskPage />} />
                    </Route>

                    <Route path="tasks">
                        <Route path=":uuid" element={<TaskDetailsPage />} />
                        <Route path=":uuid/edit" element={<EditTaskPage />} />
                    </Route>

                    <Route path="profile">
                        <Route index element={<MyProfilePage />} />
                        <Route path="password" element={<ChangePasswordPage />} />
                    </Route>

                    <Route path="users">
                        <Route index element={<UsersPage />} />
                        <Route path=":uuid" element={<UserProfilePage />} />
                    </Route>


                </Route>
                <Route path="*" element={<PageNotFound />} />
            </Routes>

        </Layout>
    </>
  )
}

export default App
