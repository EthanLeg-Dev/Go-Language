import { useState } from "react";
import CreateLanguageForm from "../components/createLanguage";
import LanguagesList from "../components/languagesList";

function Languages() {
    const [refreshKey, setRefreshKey] = useState<number>(0);

    function refreshLanguages() {
        setRefreshKey(previous => previous + 1);
    }

    return (
        <div className="body flex-col min-h-0 overflow-y-auto lg:overflow-hidden">
            <div className="flex flex-col lg:flex-1 sm:p-8 w-full max-w-6xl min-h-0 p-4 mx-auto gap-6">
                <div className="shrink-0">
                    <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                        Languages
                    </h1>
                    <p className="mt-1 text-sm text-text/60">
                        Manage the languages you want to practice.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[minmax(0,1fr)] lg:flex-1 min-h-0 gap-6">
                    <LanguagesList refreshKey={refreshKey} />
                    <CreateLanguageForm onLanguageCreated={refreshLanguages} />
                </div>
            </div>
        </div>
    );
}
export default Languages;