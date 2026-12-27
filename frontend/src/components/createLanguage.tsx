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
        <div className="flex gap-10 w-fit h-fit p-5 m-3 bg-surface border border-border rounded-sm">
            <form onSubmit={handleSubmit} className="flex flex-col grow justify-between gap-2 text-left">
                <h1>Create Language</h1>
                <label>Language Name</label>
                <input type="text" name="languagename" placeholder="Language" required className="text-text bg-surface px-2 rounded-sm border border-border" />
                <label>Language Code</label>
                <input type="text" name="languagecode" placeholder="fr, en..." required minLength={2} maxLength={2} pattern="[a-z]{2}" className="text-text bg-surface px-2 rounded-sm border border-border" />
                <button type="submit" disabled={isLoading} className="px-3 py-1 mt-3 bg-blue-400 rounded-sm hover:bg-blue-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                    {isLoading ? "Creating..." : "Create language"}
                </button>
                {feedback && (
                    <p role="status" className={feedback.type === "success" ? "text-green-500" : "text-red-500"}>
                        {feedback.message}
                    </p>
                )}
            </form>
        </div>
    )
}

export default CreateLanguageForm;