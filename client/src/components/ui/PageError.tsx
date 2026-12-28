interface PageErrorProps {
    message: string;
}

const PageError = ({message}: PageErrorProps) => {
    return(
        <>
            <div className="flex-1 flex items-center justify-center">
                <h1 className="text-xl">{message}</h1>
            </div>
        </>
    )
}

export default PageError;