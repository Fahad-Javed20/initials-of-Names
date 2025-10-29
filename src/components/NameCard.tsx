import { useState } from "react";

interface NameCardProps {
    name:string,
    jobTitle:string,
    id:number;
}

const NameCard = ({name,jobTitle,id}:NameCardProps) => {

  const [Name] = useState(()=>getInitials(name))

  function getInitials(name:string):string {
  const words = name.trim().split(" ");
  const firstTwo = words.slice(0, 2);
  const initials = firstTwo.map(word => word[0].toUpperCase()).join("");

  return initials;
}
  return (
    <div className="h-40 w-96 bg-white shadow-lg/30 rounded-xl flex justify-around items-center">
        <div className="bg-blue-200 size-20 rounded-full flex justify-center items-center font-medium text-2xl">{Name}</div>
        <div className="flex flex-col gap-2">
          <h1 className="font-semibold text-2xl">{name}</h1>
          <p>{jobTitle}</p>
          <p>ID:{id}</p>
        </div>

    </div>
  )
}

export default NameCard
