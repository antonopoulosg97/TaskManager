import Card from "../../../components/ui/Card.tsx";
import { useNavigate, useSearchParams} from "react-router";
import {useAuth} from "../../auth/hooks/useAuth.ts";
import {useEffect, useState} from "react";
import type {PaginatedUsers} from "../schema.ts";
import {getUsers} from "../api.ts";
import Loading from "../../../components/ui/Loading.tsx";
import Pagination from "../../../components/ui/Pagination.tsx";
import {formatDate} from "../../../utils/formatDate.ts";
import PageError from "../../../components/ui/PageError.tsx";

const UsersPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const page = Number(searchParams.get("page")) || 1;
    const sortBy = searchParams.get("sortBy") ?? "Lastname";
    const descending = searchParams.get("descending") === "true";
    const search = searchParams.get("search") ?? "";
    const {user : currentUser} = useAuth();
    const canViewUsers = currentUser?.capabilities.includes("VIEW_USERS") ?? false;
    const [searchText, setSearchText] = useState<string>(search);

    const [result, setResult] = useState<PaginatedUsers | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        if (!canViewUsers) return;
        setIsLoading(true);
        getUsers(page, 10, sortBy, descending,search)
            .then((data) => {
                setResult(data)
                setError(null)
            })
            .catch((e) => {
                setError(e instanceof Error ? e.message : "Something went wrong");
            })
            .finally(() => setIsLoading(false));
    },[page, sortBy, descending, search]);

    useEffect(() => {
        if (searchText === search) return;

        const timer = setTimeout(() => {
            const params = new URLSearchParams(searchParams);
            if (searchText) params.set("search", searchText);
            else params.delete("search");
            params.delete("page");
            setSearchParams(params, {replace: true});
        }, 400);

        return () => clearTimeout(timer);
    }, [searchText]);

    if (!canViewUsers) return <PageError message="You do not have permission to view users." />;

    if (error) return <PageError message={error}/>;

    if ( result === null) return <Loading />;

    const handleSort = (column : string) =>{
        const params = new URLSearchParams(searchParams);
        params.set("sortBy", column);
        params.set("descending", String(column === sortBy && !descending));
        params.delete("page");
        setSearchParams(params);
    }
    const arrow = (column: string) => {
        if (column !== sortBy) return "";
        return descending ? " ▼" : " ▲";
    }

    return (
        <>

            <div className="flex-1 flex flex-col items-center px-4 py-8">
                <h2 className="text-2xl font-bold mb-6">Users</h2>
                <Card addClass="w-full max-w-4xl min-h-160 overflow-x-auto ">
                    <input
                        type="text"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder="Search by name"
                        aria-label="Search users"
                        className="block mx-auto w-full max-w-sm mb-4 border border-gray-300 rounded-full px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <table className="w-full text-center whitespace-nowrap">
                        <thead>
                        <tr className="border-b border-gray-300 text-sm text-gray-600">
                            <th className="py-2 px-8 cursor-pointer" onClick={() => handleSort("Lastname")}>Name{arrow("Lastname")}</th>
                            <th className="py-2 px-8 cursor-pointer" onClick={() => handleSort("Username")}>Username{arrow("Username")}</th>
                            <th className="py-2 px-8">Telephone</th>
                            <th className="py-2 px-8 cursor-pointer" onClick={() => handleSort("Role")}>Role{arrow("Role")}</th>
                            <th className="py-2 px-8 cursor-pointer" onClick={() => handleSort("CreatedAt")}>Created At{arrow("CreatedAt")}</th>
                        </tr>
                        </thead>
                        <tbody className={isLoading ? "opacity-50" : ""}>
                        {result.data.map(user => (
                            <tr key={user.uuid} className={`border-b border-gray-200 ${result.data.length === result.pageSize ? "last:border-b-0" : ""} cursor-pointer hover:bg-gray-100`}
                                onClick={() => navigate(`/users/${user.uuid}`)}>
                                <td className="py-3 px-8">{user.lastname} {user.firstname}</td>
                                <td className="py-3 px-8">{user.username}</td>
                                <td className="py-3 px-8">{user.phoneNumber}</td>
                                <td className="py-3 px-8">{user.role}</td>
                                <td className="py-3 px-8">{formatDate(user.createdAt)}</td>
                            </tr>
                        ))}

                        </tbody>
                    </table>
                    {result.data.length === 0 && (
                        <p className="text-center text-gray-500 py-8">No users found</p>
                    )}
                </Card>
                <div className="mt-auto pt-8">
                    {result.totalPages > 0 && (
                        <Pagination page={page} totalPages={result.totalPages} />
                    )}
                </div>
            </div>


        </>
    )
}
export default UsersPage;