import { useState } from "react";
import CreateLanguageForm from "../components/createLanguage";
import LanguagesList from "../components/languagesList";

function Languages() {
    const [refreshKey, setRefreshKey] = useState<number>(0);

    function refreshLanguages() {
        setRefreshKey(previous => previous + 1);
    }

    return (
        <div className="body">
            <CreateLanguageForm onLanguageCreated={refreshLanguages} />
            <LanguagesList refreshKey={refreshKey} />
        </div>
    )
}
export default Languages;