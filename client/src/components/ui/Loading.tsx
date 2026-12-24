import {Loader} from "lucide-react";


const Loading = () => {
    return (
        <>

            <div className="flex-1 flex justify-center items-center">
                <p className="flex items-center gap-2 text-2xl">
                    <Loader size={24} className="animate-spin" />
                    Loading...
                </p>
            </div>

        </>
    )
}

export default Loading;