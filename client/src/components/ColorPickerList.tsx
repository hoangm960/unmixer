import ColorPicker from "@components/ColorPicker";
import { DEFAULT_COLOR, SUGGESTED_COLORS } from "@constants/colors";

interface Props {
    label: string;
    colors: string[];
    onChange: (colors: string[]) => void;
    isInput?: boolean;
}

function ColorPickerList({ label, colors, onChange, isInput = true }: Props) {
    const onChangeColor = (color: string, index: number) => {
        onChange(
            colors.map((current, currentIndex) =>
                currentIndex === index ? color : current
            )
        );
    };

    const onRemove = (index: number) => {
        onChange(colors.filter((_, currentIndex) => currentIndex !== index));
    };

    const onAdd = () => {
        const nextColor =
            SUGGESTED_COLORS.find((color) => !colors.includes(color)) ??
            DEFAULT_COLOR;
        onChange([...colors, nextColor]);
    };

    return (
        <section className="flex flex-col items-center gap-2">
            <h2 className="text-2xl font-bold">{label}</h2>

            <div className="flex flex-wrap items-start justify-center gap-2">
                {colors.map((color, index) => (
                    <ColorPicker
                        key={index}
                        color={color}
                        index={index}
                        onChangeColor={onChangeColor}
                        onRemove={
                            isInput && colors.length > 1
                                ? () => onRemove(index)
                                : undefined
                        }
                    />
                ))}

                {isInput && (
                    <button
                        type="button"
                        aria-label="Add color"
                        onClick={onAdd}
                        className="self-center rounded-lg bg-gray-800 px-5 py-2.5 text-2xl text-white hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                    >
                        +
                    </button>
                )}
            </div>
        </section>
    );
}

export default ColorPickerList;
