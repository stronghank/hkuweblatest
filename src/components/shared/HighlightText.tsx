interface HighlightTextProps {
    text: string;
    highlights: string[];
    className?: string;
}

const HighlightText: React.FC<HighlightTextProps> = ({
    text,
    highlights,
    className = "bg-yellow-200",
}) => {
    if (!text) return <span>{text}</span>;

    const validHighlights = highlights.filter((h) => h && h.trim());
    if (validHighlights.length === 0) return <span>{text}</span>;

    const pattern = validHighlights
        .map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|");

    const regex = new RegExp(`(${pattern})`, "gi");
    const parts = text.split(regex);

    return (
        <span>
            {parts.map((part, i) =>
                regex.test(part) ? (
                    <mark
                        key={i}
                        className={`${className} px-0.5 rounded-sm font-medium`}
                    >
                        {part}
                    </mark>
                ) : (
                    <span key={i}>{part}</span>
                )
            )}
        </span>
    );
};

export default HighlightText;
