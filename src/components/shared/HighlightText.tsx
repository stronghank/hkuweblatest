interface HighlightTextProps {
    text: string;
    highlight: string;
    className?: string;
}

const HighlightText: React.FC<HighlightTextProps> = ({
    text,
    highlight,
    className = "bg-yellow-200",
}) => {
    if (!highlight.trim() || !text) return <span>{text}</span>;

    const escapedHighlight = highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const regex = new RegExp(`(${escapedHighlight})`, "gi");
    const parts = text.split(regex); // exclude regex matches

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
