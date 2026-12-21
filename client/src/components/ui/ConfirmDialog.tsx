import Card from "./Card.tsx";
import Button from "./Button.tsx";

interface ConfirmDialogProps {
    onCancel: () => void;
    onConfirm: () => void;
    message:string;
    confirmLabel:string;
}

const ConfirmDialog = ({onCancel, onConfirm, message, confirmLabel} :ConfirmDialogProps) => {



    return (
        <>
            <div className="fixed inset-0 z-100 bg-black/50 flex items-center justify-center" onClick={onCancel}>
                <div onClick={(e) => e.stopPropagation()}>
                    <Card>
                        <h1>{message}</h1>
                        <div className="flex items-center justify-center gap-2 mt-2">
                            <Button label={confirmLabel} variant="delete" onClick={onConfirm} />
                            <Button label="Cancel" variant="cancel" onClick={onCancel}/>
                        </div>

                    </Card>
                </div>
            </div>
        </>
    )
}

export default ConfirmDialog;