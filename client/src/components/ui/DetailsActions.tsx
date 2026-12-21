import { SquareArrowLeftExit, SquareArrowRightEnter, SquarePen, Trash } from "lucide-react";
import Button from "./Button.tsx";

interface DetailsActionsProps {
    isManager: boolean;
    isMember?: boolean;
    onEdit?: () => void;
    onDelete?: () => void;
}

const DetailsActions = ({ isManager, isMember, onEdit, onDelete}: DetailsActionsProps) => (
    <div className="flex items-center gap-2">
        {isManager && isMember !== undefined && (isMember
            ? <Button label="Leave" variant="leave" type="button" icon={<SquareArrowLeftExit size={16} />} />
            : <Button label="Join" variant="join" type="button" icon={<SquareArrowRightEnter size={16} />} />)}
        <Button label="Edit" variant="edit" type="button" onClick={onEdit} icon={<SquarePen size={16} />} />
        <Button label="Delete" variant="delete" type="button" onClick={onDelete} icon={<Trash size={16} />} />
    </div>
);

export default DetailsActions;