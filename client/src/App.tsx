import { useRef, useState } from "react";
import ColorPickerList from "@components/ColorPickerList";
import { DEFAULT_COLOR } from "@constants/colors";
import { solveMix, type MixResult } from "@/lib/api";
import { getReadableTextColor } from "@/lib/color";

type Status = "idle" | "loading" | "error";

function App() {
    const [inputs, setInputs] = useState<string[]>([DEFAULT_COLOR]);
    const [target, setTarget] = useState<string>(DEFAULT_COLOR);
    const [results, setResults] = useState<MixResult[]>([]);
    const [status, setStatus] = useState<Status>("idle");
    const [error, setError] = useState<string | null>(null);
    const requestId = useRef(0);

    const resetResult = () => {
        requestId.current += 1;
        setResults([]);
        setStatus("idle");
        setError(null);
    };

    const onInputsChange = (colors: string[]) => {
        setInputs(colors);
        resetResult();
    };

    const onTargetChange = (colors: string[]) => {
        setTarget(colors[0] ?? DEFAULT_COLOR);
        resetResult();
    };

    const onSolveClick = async () => {
        const currentRequest = ++requestId.current;
        setStatus("loading");
        setError(null);

        try {
            const mix = await solveMix(target, inputs);
            if (currentRequest !== requestId.current) return;

            setResults(mix);
            setStatus("idle");
        } catch (caught) {
            if (currentRequest !== requestId.current) return;

            setError(
                caught instanceof Error
                    ? caught.message
                    : "Something went wrong. Please try again."
            );
            setStatus("error");
        }
    };

    const isLoading = status === "loading";

    return (
        <main className="flex min-h-dvh w-full flex-col items-center justify-center gap-6 p-6">
            <h1 className="text-3xl font-bold">Watercolor Unmixer</h1>

            <ColorPickerList
                label="Input colors"
                colors={inputs}
                onChange={onInputsChange}
            />

            <ColorPickerList
                label="Target"
                colors={[target]}
                onChange={onTargetChange}
                isInput={false}
            />

            <button
                type="button"
                onClick={onSolveClick}
                disabled={isLoading}
                className="rounded-lg bg-blue-800 px-6 py-2.5 text-2xl font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isLoading ? "Solving…" : "Solve"}
            </button>

            {status === "error" && error && (
                <p role="alert" className="max-w-md text-center text-lg text-red-400">
                    {error}
                </p>
            )}

            {results.length > 0 && (
                <section
                    aria-label="Mixing recipe"
                    className="flex flex-col items-stretch gap-3"
                >
                    {results.map(({ hex, weight }, index) => (
                        <div
                            key={`${hex}-${index}`}
                            className="flex items-center justify-between gap-6"
                        >
                            <div
                                className="rounded-2xl px-4 py-3 text-2xl"
                                style={{
                                    backgroundColor: hex,
                                    color: getReadableTextColor(hex)
                                }}
                            >
                                {hex.toUpperCase()}
                            </div>
                            <div className="text-2xl tabular-nums">
                                {(weight * 100).toFixed(2)}%
                            </div>
                        </div>
                    ))}
                </section>
            )}
        </main>
    );
}

export default App;
