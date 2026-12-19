import { SquarePen, Trash, SquareArrowLeftExit, SquareArrowRightEnter } from "lucide-react";
import Button from "../../../components/ui/Button.tsx";

interface ProjectActionsProps {
    isManager: boolean;
    isMember: boolean;
}

const ProjectActions = ({ isManager, isMember }: ProjectActionsProps) => {
    return (
        <div className="flex items-center gap-2">
            {isManager && (
                isMember
                    ? <Button label="Leave" variant="leave" type="button" icon={<SquareArrowLeftExit size={16} />} />
                    : <Button label="Join" variant="join" type="button" icon={<SquareArrowRightEnter size={16} />} />
            )}
            <Button label="Edit" variant="edit" type="button" icon={<SquarePen size={16} />} />
            <Button label="Delete" variant="delete" type="button" icon={<Trash size={16} />} />
        </div>
    );
};

export default ProjectActions;