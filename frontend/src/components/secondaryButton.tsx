import { Link } from "react-router";

type SecondaryButtonProps = {
    text: string;
    linkto: string;
};

function SecondaryButton({ text, linkto }: SecondaryButtonProps) {
    return (
        <Link to={linkto} className="px-3 py-2 m-1 font-medium bg-secondary rounded-lg transition-colors duration-150">
            <span className="text-foreground">{text}</span>
        </Link>
    )
}

export default SecondaryButton;