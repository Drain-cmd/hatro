"use client";

import { ReactNode } from "react";

interface IEmptyCell {
  clickable?: boolean;
  action?: () => void;
  children?: ReactNode | ReactNode[];
}

const EmptyCell = ({
  clickable = false,
  action = () => {},
  children,
}: IEmptyCell) => {
  return (
    <div
      onClick={clickable ? action : undefined}
      className={`border border-amber-300 p-2 w-10 h-10 flex items-center justify-center ${
        clickable && "cursor-pointer"
      }`}
    >
      {children}
    </div>
  );
};

export default EmptyCell;
