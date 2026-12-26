import { SquareArrowLeftExit, SquareArrowRightEnter, SquarePen, Trash } from "lucide-react";
import Button from "./Button.tsx";

interface DetailsActionsProps {
    canEdit: boolean;
    canDelete: boolean;
    isMember?: boolean;
    onEdit?: () => void;
    onDelete?: () => void;
    onJoin?: () => void;
    onLeave?: () => void;
}

const DetailsActions = ({ canEdit, canDelete, isMember, onEdit, onDelete, onJoin, onLeave}: DetailsActionsProps) => {

    if (!canEdit && !canDelete) return null;
    return (
        <div className="flex items-center gap-2">
            {canEdit && isMember !== undefined && (
                isMember ?
                    <Button label="Leave" variant="leave" type="button" onClick={onLeave} icon={<SquareArrowLeftExit size={16}/>}/>
                : <Button label="Join" variant="join" type="button" onClick={onJoin} icon={<SquareArrowRightEnter size={16}/>}/>)}
            {canEdit && <Button label="Edit" variant="edit" type="button" onClick={onEdit} icon={<SquarePen size={16}/>}/>}
            {canDelete && <Button label="Delete" variant="delete" type="button" onClick={onDelete} icon={<Trash size={16}/>}/>}
        </div>
    )
};

export default DetailsActions;