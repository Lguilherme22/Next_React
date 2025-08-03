"use client";

const Page = () => {
  let count = 0;

  const Clickbutton = () => {
    count++;
    console.log(count);
  };

  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center text-3xl">
      <p>{count}</p>
      <button className="bg-blue-400 border p-3" onClick={Clickbutton}>
        +1
      </button>
    </div>
  );
};

export default Page;
