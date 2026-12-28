import { useState } from "react";
import type { SubmitEvent } from "react";

type Feedback = {
    type: "success" | "error";
    message: string;
};

type CreateLanguageProps = {
    onLanguageCreated: () => void;
};

function CreateLanguageForm({ onLanguageCreated }: CreateLanguageProps) {
    const [feedback, setFeedback] = useState<Feedback | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (isLoading) return;

        const form = event.currentTarget;
        const formData = new FormData(form);

        setIsLoading(true);
        setFeedback(null);

        try {
            const response = await fetch(
                "http://localhost:8000/languages",
                {
                    method: "POST",
                    body: formData
                }
            );

            if (!response.ok) {
                const data = await response
                    .json()
                    .catch(() => null);

                setFeedback({
                    type: "error",
                    message: typeof data?.detail === "string" ? data.detail : `HTTP error ${response.status}`
                });

                return;
            }

            setFeedback({
                type: "success",
                message: "Language created successfully"
            });

            form.reset();
            onLanguageCreated();

        } catch (error) {
            setFeedback({
                type: "error",
                message: "Unable to contact the server"
            });

            console.error(error);

        } finally {
            setIsLoading(false);
        }
    }

    return (
        <section className="flex flex-col gap-5 p-5 w-full self-start bg-surface border border-border rounded-xl lg:max-h-full lg:overflow-y-auto">
            {/* Form Header */}
            <div>
                <h2 className="text-lg font-semibold">
                    Add a language
                </h2>

                <p className="mt-1 text-sm text-text/60">
                    Add a new language to your learning library.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Language name */}
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="languagename" className="text-sm font-medium">
                        Language name
                    </label>
                    <input
                        id="languagename"
                        type="text"
                        name="languagename"
                        placeholder="e.g. French"
                        required
                        maxLength={80}
                        className="w-full px-3 py-2.5 text-sm text-text bg-surface border border-border rounded-lg outline-none transition-colors placeholder:text-text/40 focus:border-primary"
                    />

                </div>

                {/* Language code */}
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="languagecode" className="text-sm font-medium">
                        Language code
                    </label>
                    <input
                        id="languagecode"
                        type="text"
                        name="languagecode"
                        placeholder="e.g. fr"
                        required
                        minLength={2}
                        maxLength={2}
                        pattern="[a-z]{2}"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        className="w-full px-3 py-2.5 text-sm text-text bg-surface border border-border rounded-lg outline-none transition-colors placeholder:text-text/40 focus:border-primary"
                    />
                    <p className="text-xs text-text/50">
                        Two-letter language code.
                    </p>

                </div>

                {/* Submit button */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full px-4 py-2.5 mt-1 bg-blue-400 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? "Creating..." : "Create language"}
                </button>

                {/* Feedback */}
                {feedback && (
                    <p role="status" className={`p-3 text-sm rounded-lg ${feedback.type === "success"
                        ? "text-green-500"
                        : "text-red-500"
                        }`}
                    >
                        {feedback.message}
                    </p>
                )}

            </form>
        </section>
    );
}

export default CreateLanguageForm;