import Image from "next/image";
import HelloWord from "./hello_world";

export default function Page2() {
  return (
    <> 
      <h1 className="font-bold">Hello World!</h1>
      <HelloWord param="World" />
    </>
  ); 
}
