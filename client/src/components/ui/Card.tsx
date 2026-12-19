import type { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
    addClass?: string;
}

const Card = ({ children, addClass = "" }: CardProps) => {
    return (
        <div className={`bg-surface rounded-lg shadow-md p-6 ${addClass}`}>
            {children}
        </div>
    );
};

export default Card;