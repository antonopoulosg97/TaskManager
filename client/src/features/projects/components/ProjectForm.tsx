import Card from "../../../components/ui/Card.tsx";
import TextField from "../../users/components/TextField.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import type {UserSummary} from "../../users/schema.ts";
import {type ReactNode, useState} from "react";
import {projectFormSchema, type ProjectFormValues} from "../schema.ts";
import Button from "../../../components/ui/Button.tsx";
import { X} from "lucide-react";
import SearchBar from "../../../components/ui/SearchBar.tsx";
import {matchesName} from "../../../utils/matchesName.ts";


interface ProjectFormProps {
    title: string;
    defaultValues: ProjectFormValues;
    users: UserSummary[];
    creatorUuid: string;
    saveError: string | null;
    showStatus: boolean;
    buttonLabel: string;
    buttonIcon: ReactNode;
    onSubmit: (data: ProjectFormValues) => void;
    onCancel: () => void;
}


const ProjectForm = ({title, defaultValues, users, creatorUuid, saveError, showStatus, buttonLabel, buttonIcon, onSubmit, onCancel}: ProjectFormProps) => {

    const [search, setSearch] = useState("");

    const {
        register,
        handleSubmit,
        formState: {errors, isDirty},
    } = useForm<ProjectFormValues>({
        resolver: zodResolver(projectFormSchema),
        defaultValues: defaultValues,
    });
    const sortedUsers = [
        ...users.filter((user) => user.uuid === creatorUuid),
        ...users.filter((user) => user.uuid !== creatorUuid),
    ];

    const handleFormSubmit = (data: ProjectFormValues) => {
        if (!isDirty) {
            onCancel();
            return;
        }
        onSubmit(data);
    };

    return (
        <>
            <Card addClass="w-full max-w-lg">
                <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4" noValidate>
                    <h1 className="text-xl text-brand text-center">{title}</h1>
                    <TextField
                        id="name"
                        label="Name"
                        {...register("name")}
                        error={errors.name?.message}
                    />

                    <div className="flex flex-col gap-1" >
                        <label htmlFor="description" className="text-sm text-gray-600">Description</label>
                        <textarea
                            id="description"
                            {...register("description")}
                            rows={4}
                            className={`scrollbar-none border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.description ? "border-red-500" : "border-gray-300"}`}
                        />
                        {errors.description && <p className="text-sm text-red-600">{errors.description.message}</p>}
                    </div>

                    <TextField
                        id="dueDate"
                        label="Due date"
                        type="date"
                        {...register("dueDate")}
                        error={errors.dueDate?.message}
                    />

                    {showStatus && (
                    <div className="flex flex-col gap-1">
                        <label htmlFor="status" className="text-sm text-gray-600">Status</label>
                        <select
                            id="status"
                            {...register("status")}
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <option value="Todo">To do</option>
                            <option value="InProgress">In progress</option>
                            <option value="Done">Done</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>
                        )}


                    <div className="flex flex-col gap-1">
                        <p className="text-sm text-gray-600">Users</p>
                        <div className="border border-gray-300 rounded px-3 py-2 max-h-48 overflow-y-auto space-y-1">
                            <SearchBar id="user-search" value={search} onChange={setSearch} placeholder="Search by name" />
                            {sortedUsers.map((user) => {
                                const isVisible = matchesName(user.firstname, user.lastname, search);
                                return (
                                    <label key={user.uuid} className={`flex items-center gap-2 cursor-pointer ${isVisible ? "" : "hidden"}`}>
                                        {user.uuid === creatorUuid ? (
                                            <input type="checkbox" checked disabled readOnly />
                                        ) : (
                                            <input
                                                type="checkbox"
                                                value={user.uuid}
                                                {...register("membersUuids")}
                                            />
                                        )}
                                        {user.firstname} {user.lastname}
                                    </label>
                                );
                            })}
                        </div>
                    </div>
                    {saveError && (
                        <p className="text-sm text-red-600 text-center">{saveError}</p>
                    )}
                    <div className="flex justify-center gap-4 ">
                        <Button label={buttonLabel} type="submit" variant="join" icon={buttonIcon} />
                        <Button label="Cancel" onClick={onCancel} type="button" variant="delete" icon={<X size={16} />} />
                    </div>
                </form>
            </Card>
        </>
    )
}

export default ProjectForm;