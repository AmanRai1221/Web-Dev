import Image from "next/image";

export default function Home() {
  // console.log("The ID is: ", process.env.ID);
  // console.log("The SECRET is: ", process.env.SECRET);
  return (
    <section>
      <div>
        <h1>Home</h1>
      </div>

      <div>
        The id is {process.env.NEXT_PUBLIC_NAME} and secret is {process.env.SECRET} and name is {process.env.NAME}
      </div>

    
    </section>
    
  );
}
