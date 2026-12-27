import { useState, useEffect } from "react";

type Language = {
    id: number;
    name: string;
    code: string;
};

type LanguageListProps = {
    refreshKey: number;
};

function LanguagesList({ refreshKey }: LanguageListProps) {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [languages, setLanguages] = useState<Language[]>([]);
    const [error, setError] = useState<string | null>(null);

    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchLanguages() {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetch(
                    "http://localhost:8000/languages",
                    {
                        method: "GET",
                        signal: controller.signal
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        `HTTP error ${response.status}`
                    );
                }

                const data: Language[] = await response.json();

                if (!controller.signal.aborted) {
                    setLanguages(data);
                }

            } catch (error) {
                if (controller.signal.aborted) return;

                setError(
                    error instanceof Error ? error.message : "Unable to fetch languages"
                );

            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        fetchLanguages();

        return () => controller.abort();
    }, [refreshKey]);



    async function handleDelete(languageId: number) {
        if (deletingId !== null || isLoading) return;

        setDeletingId(languageId);
        setDeleteError(null);

        try {
            const response = await fetch(
                `http://localhost:8000/languages/${languageId}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                const data = await response
                    .json()
                    .catch(() => null);

                throw new Error(
                    typeof data?.detail === "string" ? data.detail : `HTTP error ${response.status}`
                );
            }

            setLanguages(previous => previous.filter(language => language.id !== languageId));
        } catch (error) {
            setDeleteError(
                error instanceof Error ? error.message : "Unable to delete language"
            );

        } finally {
            setDeletingId(null);
        }
    }

    return (
        <div className="flex flex-col h-100 w-full sm:w-fit">
            <h2>Languages</h2>
            {isLoading && (
                <p>Loading languages...</p>
            )}

            {error && (
                <p className="text-red-500">
                    {error}
                </p>
            )}

            {!isLoading && !error && (
                languages.length === 0 ? (
                    <p>No languages found.</p>
                ) : (
                    <ul className="flex flex-col gap-2 p-2 border border-border rounded-sm overflow-y-auto">
                        {languages.map(language => (
                            <div>
                                <li key={language.id} className="flex justify-between items-center p-2 rounded-sm">
                                    <span className="w-fit h-fit px-1 mx-1 text-black text-xs font-bold bg-accent rounded-full">#{language.id}</span>
                                    <span className="mx-1">{language.name}</span>
                                    <span className="px-1 bg-slate-500/50 rounded-sm">{language.code}</span>
                                    <button type="submit" onClick={() => handleDelete(language.id)} disabled={deletingId !== null} aria-label={`Delete ${language.name}`} className="ml-3 px-1 text-red-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                                        {deletingId === language.id ? "..." : "X"}
                                    </button>
                                </li>
                                <hr className="border-none h-px bg-border " />
                            </div>
                        ))}
                    </ul>
                )
            )}
            {deleteError && (
                <p role="alert" className="text-red-500">
                    {deleteError}
                </p>
            )}
        </div>
    )
}

export default LanguagesList;