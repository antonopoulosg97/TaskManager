import { SquareArrowLeftExit, SquareArrowRightEnter, SquarePen, Trash } from "lucide-react";
import Button from "./Button.tsx";

interface DetailsActionsProps {
    isManager: boolean;
    isMember?: boolean;
    isCreator?: boolean;
    onEdit?: () => void;
    onDelete?: () => void;
    onJoin?: () => void;
    onLeave?: () => void;
}

const DetailsActions = ({ isManager, isMember, isCreator, onEdit, onDelete, onJoin, onLeave}: DetailsActionsProps) => {

    if (!isManager) {
        return null;
    }
    return (
        <div className="flex items-center gap-2">
            {isMember !== undefined && (isMember
                ?!isCreator &&
                    <Button label="Leave" variant="leave" type="button" onClick={onLeave} icon={<SquareArrowLeftExit size={16}/>}/>
                : <Button label="Join" variant="join" type="button" onClick={onJoin} icon={<SquareArrowRightEnter size={16}/>}/>)}
            <Button label="Edit" variant="edit" type="button" onClick={onEdit} icon={<SquarePen size={16}/>}/>
            <Button label="Delete" variant="delete" type="button" onClick={onDelete} icon={<Trash size={16}/>}/>
        </div>
    )
};

export default DetailsActions;