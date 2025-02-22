import type { ReactNode } from 'react';

type WrapperProps = {
  children: ReactNode;
  className?: string;
};

const Wrapper = ({ children, className = '' }: WrapperProps) => (
  <div className={`py-8 md:py-12 lg:py-16 ${className}`}>{children}</div>
);

export { Wrapper };