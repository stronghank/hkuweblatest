import { useState, useRef, useEffect } from "react";

interface EditableSelectProps {
    id: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    options: string[];
    placeholder?: string;
    required?: boolean;
    className?: string;
    disabled?: boolean;
}

const EditableSelect: React.FC<EditableSelectProps> = ({
    id,
    name,
    value,
    onChange,
    options,
    placeholder = "Select or type...",
    required = false,
    className = "",
    disabled = false,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [filteredOptions, setFilteredOptions] = useState<string[]>(options);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Filter options based on input value
    useEffect(() => {
        if (!value) {
            setFilteredOptions(options);
        } else {
            const filtered = options.filter((option) =>
                option.toLowerCase().includes(value.toLowerCase())
            );
            setFilteredOptions(filtered);
        }
    }, [value, options]);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e);
        setIsOpen(true); // Open dropdown when typing
    };

    const handleOptionSelect = (option: string) => {
        const syntheticEvent = {
            target: {
                name,
                value: option,
            },
        } as React.ChangeEvent<HTMLInputElement>;

        onChange(syntheticEvent);
        setIsOpen(false);
    };

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);

            // Focus input when opening dropdown
            if (!isOpen && inputRef.current) {
                inputRef.current.focus();
            }
        }
    };

    return (
        <div className="relative w-full" ref={wrapperRef}>
            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    id={id}
                    name={name}
                    value={value}
                    onChange={handleInputChange}
                    onFocus={() => setIsOpen(true)}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
                    className={`w-full rounded-md border border-gray-300 px-4 py-3 text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors pr-10 ${className}`}
                    autoComplete="off"
                />
                <div
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 cursor-pointer"
                    onClick={toggleDropdown}
                >
                    <svg
                        className={`h-5 w-5 transition-transform duration-200 ${isOpen ? "transform rotate-180" : ""}`}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                </div>
            </div>

            {isOpen && !disabled && filteredOptions.length > 0 && (
                <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md max-h-60 overflow-auto border border-gray-200">
                    <ul className="py-1">
                        {filteredOptions.map((option, index) => (
                            <li
                                key={index}
                                className={`px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-700 ${
                                    option === value
                                        ? "bg-gray-100 font-medium"
                                        : ""
                                }`}
                                onClick={() => handleOptionSelect(option)}
                            >
                                {option}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default EditableSelect;
