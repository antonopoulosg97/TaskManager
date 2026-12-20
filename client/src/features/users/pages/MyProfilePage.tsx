import Card from "../../../components/ui/Card.tsx";
import {MOCK_USER} from "../MockUser.ts";
import TextField from "../components/TextField.tsx";
import {formatDate} from "../../../utils/formatDate.ts";
import Button from "../../../components/ui/Button.tsx";
import {SquarePen, KeyRound, SavePen, X} from "lucide-react";
import {useState} from "react";
import {useNavigate} from "react-router";



const MyProfilePage = () => {

    const navigate = useNavigate();
    const initialForm = {
        firstname: MOCK_USER.firstname,
        lastname: MOCK_USER.lastname,
        phoneNumber: MOCK_USER.phoneNumber ?? "",
    };

    const [isEditing, setEditing] = useState(false);
    const [savedForm, setSavedForm] = useState(initialForm);
    const [form, setForm] = useState(initialForm);

    const handleEdit = () => {
        setEditing(true);
    }
    const handleSave = () => {
        setSavedForm(form);
        setEditing(false);
    };
    const handleCancel = () => {
        setForm(savedForm);
        setEditing(false);
    }
    const handleChangePassword = () => {
        navigate("/profile/password");
    }


    return (
        <>
            <div className="container mx-auto  min-[400px]:py-14 flex justify-center">
                <Card addClass="w-full max-w-sm flex flex-col items-center gap-6">
                    <h1 className="text-xl text-brand  ">Personal Details</h1>
                    <TextField id="username" label="Username" value={MOCK_USER.username} disabled addClass="w-68"/>
                    <TextField
                        id="firstname"
                        label="Firstname"
                        value={form.firstname}
                        onValueChange={(value) => setForm((prev) => ({ ...prev, firstname: value }))}
                        disabled={!isEditing}
                        addClass="w-68"
                    />
                    <TextField
                        id="lastname"
                        label="Lastname"
                        value={form.lastname}
                        onValueChange={(value) => setForm((prev) => ({ ...prev, lastname: value }))}
                        disabled={!isEditing}
                        addClass="w-68"
                    />
                    <TextField
                        id="phone"
                        type="tel"
                        label="Mobile"
                        value={form.phoneNumber}
                        onValueChange={(value) => setForm((prev) => ({ ...prev, phoneNumber: value }))}
                        disabled={!isEditing}
                        addClass="w-68"
                    />
                    <TextField id="role" label="Role" value={MOCK_USER.role} disabled addClass="w-68" />
                    <TextField id="created_at" label="Created At" value={formatDate(MOCK_USER.createdAt)} disabled addClass="w-68" />


                    {!isEditing ? (
                        <div className="space-x-4">
                            <Button label="Change Password" onClick={handleChangePassword} variant="edit" type="button" icon={<KeyRound size={16} />} />
                            <Button label="Edit" onClick={handleEdit} variant="edit" type="button" icon={<SquarePen size={16} />} />
                        </div>
                    ) : (
                        <div className="space-x-4">
                            <Button label="Save" onClick={handleSave} variant="join" type="button" icon={<SavePen size={16} />} />
                            <Button label="Cancel" onClick={handleCancel} variant="delete" type="button" icon={<X size={16} />} />
                        </div>
                    )
                    }


                </Card>
            </div>
        </>
    )
}

export default MyProfilePage;