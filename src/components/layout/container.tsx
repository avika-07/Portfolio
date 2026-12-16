import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ContainerSize = "default" | "narrow" | "wide";

export interface ContainerProps<T extends ElementType = "div"> {
  as?: T;
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
}

const sizeClasses: Record<ContainerSize, string> = {
  narrow: "max-w-[768px]",
  default: "max-w-[1120px]",
  wide: "max-w-[1280px]",
};

export function Container<T extends ElementType = "div">({
  as,
  size = "default",
  className,
  children,
  ...props
}: ContainerProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof ContainerProps<T>>) {
  const Component = as ?? "div";

  return (
    <Component
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizeClasses[size], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
