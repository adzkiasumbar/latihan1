import { ReactNode } from "react";

type CardListProps = {
  children: ReactNode;
};

const CardList = ({ children }: CardListProps) => {
  return (
    <div className="w-full p-4">
      {children}
    </div>
  );
};

export default CardList;