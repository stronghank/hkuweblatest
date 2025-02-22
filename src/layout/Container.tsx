import type { ReactNode } from 'react';

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

const Container = ({ children, className = '' }: ContainerProps) => (
  <div
    className={`mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 ${className}`}
  >
    {children}
  </div>
);

export { Container };