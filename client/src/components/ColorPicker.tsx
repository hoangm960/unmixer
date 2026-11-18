import { useState } from "react";
import ColorFul from "@uiw/react-color-colorful";
import { hexToHsva, hsvaToHex } from "@uiw/color-convert";
import { getReadableTextColor } from "@/lib/color";

interface Props {
    color: string;
    index: number;
    onChangeColor: (color: string, index: number) => void;
    onRemove?: () => void;
}

function ColorPicker({ color, index, onChangeColor, onRemove }: Props) {
    const [isShowPicker, setIsShowPicker] = useState(false);
    const [draft, setDraft] = useState(() => hexToHsva(color));

    const togglePicker = () => {
        setDraft(hexToHsva(color));
        setIsShowPicker((isOpen) => !isOpen);
    };

    return (
        <div className="flex w-fit flex-col items-center gap-2 p-2">
            <button
                type="button"
                aria-label={`Edit color ${color}`}
                aria-expanded={isShowPicker}
                className="rounded-2xl px-4 py-3 text-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                style={{
                    backgroundColor: color,
                    color: getReadableTextColor(color)
                }}
                onClick={togglePicker}
            >
                {color.toUpperCase()}
            </button>

            {isShowPicker && (
                <ColorFul
                    color={draft}
                    onChange={(next) => {
                        setDraft(next.hsva);
                        onChangeColor(hsvaToHex(next.hsva).toLowerCase(), index);
                    }}
                    disableAlpha
                />
            )}

            {onRemove && (
                <button
                    type="button"
                    onClick={onRemove}
                    className="text-sm text-gray-400 underline-offset-2 hover:text-red-400 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                    Remove
                </button>
            )}
        </div>
    );
}

export default ColorPicker;
