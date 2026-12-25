import PrimaryButton from "./primaryButton";

function Header() {
    return (
        <nav className="flex sm:flex-row flex-col gap-2 justify-between items-center w-full px-10 py-5 mb-5">
            <div>
                <h1 className="font-medium">
                    <span>Go</span>
                    <span className="font-black">-</span>
                    <span className="text-primary">Language</span>
                </h1>
            </div>

            <div>
                <PrimaryButton text="Homepage" linkto="/" />
                <PrimaryButton text="Languages" linkto="/languages" />
            </div>
        </nav>
    )
}

export default Header;