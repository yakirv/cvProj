import { useState } from "react";
import CustomInput from "./CustomInput";


export default function Person() {
  const [person, setPerson] = useState({ firstName: "John", lastName: 'Snow' });

 

  return (
    <>
      <h1>{person.firstName}  {person.lastName}</h1>
      <CustomInput id='firstName' value={person.firstName} person={person} setPerson={setPerson} />
      <CustomInput id='lastName' value={person.lastName} person={person} setPerson={setPerson} />
    </>
  );
}
