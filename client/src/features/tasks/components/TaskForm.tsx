import Card from "../../../components/ui/Card.tsx";
import TextField from "../../users/components/TextField.tsx";
import Button from "../../../components/ui/Button.tsx";
import { X} from "lucide-react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {taskFormSchema, type TaskFormValues} from "../schema.ts";
import type {UserSummary} from "../../users/schema.ts";
import {type ReactNode, useState} from "react";
import SearchBar from "../../../components/ui/SearchBar.tsx";
import {matchesName} from "../../../utils/matchesName.ts";

interface TaskFormProps {
    title: string;
    defaultValues: TaskFormValues;
    projectMembers: UserSummary[];
    saveError: string | null;
    showStatus: boolean;
    buttonLabel: string;
    buttonIcon: ReactNode;
    onSubmit: (data: TaskFormValues) => void;
    onCancel: () => void;
}

const TaskForm = ({title, defaultValues, projectMembers, saveError, showStatus, buttonLabel, buttonIcon, onSubmit, onCancel}: TaskFormProps) => {
    const [search, setSearch] = useState("");
    const {
        register,
        handleSubmit,
        formState: {errors, isDirty},
    } = useForm<TaskFormValues>({
        resolver: zodResolver(taskFormSchema),
        defaultValues: defaultValues,
    });

    const handleFormSubmit = (data: TaskFormValues) => {
        if (!isDirty) {
            onCancel();
            return;
        }
        onSubmit(data);
    };

    return (
        <Card addClass="w-full max-w-lg">
            <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4" noValidate>
                <h1 className="text-xl text-brand text-center">{title}</h1>

                <TextField
                    id="name"
                    label="Name"
                    {...register("name")}
                    error={errors.name?.message}
                />

                <div className="flex flex-col gap-1">
                    <label htmlFor="description" className="text-sm text-gray-600">Description</label>
                    <textarea
                        id="description"
                        rows={4}
                        {...register("description")}
                        className={`scrollbar-none border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.description ? "border-red-500" : "border-gray-300"}`}
                    />
                    {errors.description && <p className="text-sm text-red-600">{errors.description.message}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="priority" className="text-sm text-gray-600">Priority</label>
                    <select
                        id="priority"
                        {...register("priority")}
                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Critical">Critical</option>
                    </select>
                </div>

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

                <TextField
                    id="dueDate"
                    label="Due date"
                    type="date"
                    {...register("dueDate")}
                    error={errors.dueDate?.message}
                />

                <div className="flex flex-col gap-1">
                    <p className="text-sm text-gray-600">Assigned to</p>
                    {projectMembers.length === 0 ? (
                        <p className="text-gray-400 italic">This project has no members</p>
                    ) : (
                        <div className="border border-gray-300 rounded px-3 py-2 max-h-48 overflow-y-auto space-y-1">
                            <SearchBar id="member-search" value={search} onChange={setSearch} placeholder="Search by name" />
                            {projectMembers.map((member) => (
                                <label
                                    key={member.uuid}
                                    className={`flex items-center gap-2 cursor-pointer ${matchesName(member.firstname, member.lastname, search) ? "" : "hidden"}`}
                                >
                                    <input
                                        type="checkbox"
                                        value={member.uuid}
                                        {...register("membersUuids")}
                                    />
                                    {member.firstname} {member.lastname}
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                {saveError && (
                    <p className="text-sm text-red-600 text-center">{saveError}</p>
                )}
                <div className="flex justify-center gap-4">
                    <Button label={buttonLabel} variant="join" type="submit" icon={buttonIcon} />
                    <Button label="Cancel" onClick={onCancel} variant="delete" type="button" icon={<X size={16} />} />
                </div>
            </form>
        </Card>
    );
};

export default TaskForm;