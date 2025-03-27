interface IContainerProps {
    children: React.ReactNode;
}

const container: React.FC<IContainerProps> = ({ children }) => {
    return (
        <div className="mx-auto bg-gray-50 min-h-screen py-8 px-6 sm:px-6 lg:px-8 flex flex-col items-center justify-start">
            {children}
        </div>
    );
};

export default container;
