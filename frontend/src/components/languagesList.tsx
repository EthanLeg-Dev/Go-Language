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
        <section className="flex flex-col min-w-0 min-h-0 overflow-hidden bg-surface border border-border rounded-xl">
            {/* List header */}
            <div className="flex items-center justify-between gap-3 p-5 shrink-0 border-b border-border">
                <h2 className="text-lg font-semibold">
                    My Languages
                </h2>

                {!isLoading && !error && (
                    <span className="px-2.5 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                        {languages.length} language(s)
                    </span>
                )}

            </div>

            {/* Loading state */}
            {isLoading && (
                <p className="p-6 text-sm text-text/60 text-center">
                    Loading languages...
                </p>
            )}

            {/* Error state */}
            {error && (
                <p className="p-5 text-sm text-red-500">
                    {error}
                </p>
            )}

            {/* Languages list */}
            {!isLoading && !error && (
                languages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-2 p-10">
                        <p className="font-medium">
                            No languages yet.
                        </p>

                        <p className="text-sm text-text/60 text-center">
                            Create your first language to get started.
                        </p>

                    </div>
                ) : (
                    <ul className="flex flex-col flex-1 min-h-0 max-h-[45dvh] lg:max-h-none overflow-y-auto divide-y divide-border px-5">
                        {languages.map(language => (
                            <li key={language.id} className="group flex items-center gap-3 py-4 shrink-0">
                                {/* Language code */}
                                <span className="flex items-center justify-center shrink-0 size-11 rounded-lg bg-primary/10 text-primary text-sm font-semibold uppercase">
                                    {language.code}
                                </span>

                                {/* Language infos */}
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium wrap-break-word">
                                        {language.name}
                                    </p>

                                    <p className="text-xs text-text/50">
                                        #{language.id}
                                    </p>

                                </div>

                                {/* Delete button */}
                                <button type="button" onClick={() => handleDelete(language.id)} disabled={deletingId !== null} aria-label={`Delete ${language.name}`} className="size-9 shrink-0 rounded-lg text-text/50 text-xl hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                                    {deletingId === language.id ? "..." : "x"}
                                </button>
                            </li>
                        ))}
                    </ul>
                )
            )}

            {/* Delete error */}
            {deleteError && (
                <p role="alert" className="p-4 text-sm text-red-500 border-t border-border bg-red-500/5">
                    {deleteError}
                </p>
            )}

        </section>
    );
}

export default LanguagesList;