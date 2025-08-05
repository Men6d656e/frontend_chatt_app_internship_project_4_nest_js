import { Smile } from "lucide-react";
import React from "react";

function MainPage() {
  return (
    <div className="h-screen flex relative justify-center items-center">
      <h1 className="font-black text-3xl text-green-600 text-center flex justify-center items-center gap-3">
        Chatt with others <Smile className="animate-bounce" />
      </h1>
    </div>
  );
}

export default MainPage;
