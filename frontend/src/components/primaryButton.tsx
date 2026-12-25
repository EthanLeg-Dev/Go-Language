import { Link } from "react-router";

type PrimaryButtonProps = {
    text: string;
    linkto: string;
};

function PrimaryButton({ text, linkto }: PrimaryButtonProps) {
    return (
        <Link to={linkto} className="px-3 py-2 m-1 font-medium bg-primary rounded-lg hover:bg-primary-hover transition-colors duration-150">
            <span className="text-primary-foreground">{text}</span>
        </Link>
    )
}

export default PrimaryButton;