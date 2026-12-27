import { useState } from "react";
import CreateLanguageForm from "../components/createLanguage";
import LanguagesList from "../components/languagesList";

function Languages() {
    const [refreshKey, setRefreshKey] = useState<number>(0);

    function refreshLanguages() {
        setRefreshKey(previous => previous + 1);
    }

    return (
        <div className="body justify-center sm:justify-start">
            <div className="flex flex-col sm:flex-row w-full sm:w-fit items-center m-5">
                <LanguagesList refreshKey={refreshKey} />
                <CreateLanguageForm onLanguageCreated={refreshLanguages} />
            </div>
        </div>
    )
}
export default Languages;