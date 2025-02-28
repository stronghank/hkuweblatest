interface ErrorProps {
  errorMsg?: string;
}

const ErrorPage: React.FC<ErrorProps> = ({ errorMsg }) => {
  return (
    <>
      <h1>
        {errorMsg ? errorMsg : "An error occurred"}
      </h1>
    </>
  )
}

export default ErrorPage;