import Image from "next/image";
import fs from "fs/promises";

export default function Home() {

  const submitAction = async (e)=>{
    "use server"
    console.log(e.get("name"), e.get("add"));
    let a = await fs.writeFile("data.txt", `Name: ${e.get("name")} and Address: ${e.get("add")}`)
  }

  return (
    <div className="w-2/3 mx-auto my-12">
      <form action={submitAction}>
        <div>
          <label htmlFor="name">Name</label>
          <input id="name" name="name"
            className="text-white mx-4 border border-white px-3" type="text" />
        </div>

        <div className="my-3">
          <label htmlFor="add">Address</label>
          <input id="add" name="add"
           className="text-white border border-white px-3 mx-4" type="text" />
        </div>
        <div>
          <button className="bg-blue-500 text-white py-2 px-6 rounded-lg cursor-pointer" type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}
