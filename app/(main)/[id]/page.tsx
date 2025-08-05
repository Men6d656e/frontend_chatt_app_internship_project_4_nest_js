"use client";
import { API_BASE_URL } from "@/constant/api";
import { Loader, X } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import SendMessage from "../_components/SendMessage";
import { usemainScreenStore } from "@/store/main";
import Messages from "../_components/Messages";

type Friend = {
  username: string;
  _id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
};

function UserDynamicPage() {
  const params = useParams();
  // console.log(params.id);

  const [loading, setLoading] = useState(false);
  const [friend, setfriend] = useState<Friend | null>(null);
  const onlineUsers = usemainScreenStore((state) => state.onlineUsers);

  const isFriendOnline = friend && onlineUsers.includes(friend._id);

  // const router = useRouter();
  const router = useRouter();

  useEffect(() => {
    const getTheIndividualUser = async () => {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/user/fetchfriend`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: params.id,
        }),
        credentials: "include",
      });
      const response = await res.json();
      // console.log(response);
      if (response.success) {
        // setdata(response.data);
        setfriend(response.data.user);
        setLoading(false);
      } else {
        // console.log(response.message);
        setLoading(false);
      }
    };
    getTheIndividualUser();
  }, [params.id]);
  return (
    <div className="flex flex-col  w-full h-screen">
      {loading ? (
        <Loader className=" animate-spin m-auto text-green-500" />
      ) : (
        <>
          {/* header */}
          <div className="bg-green-200 flex justify-between items-center  p-4">
            {/* user */}
            <div className=" flex items-center cursor-pointer">
              <div className="mr-2 rounded-full bg-green-200 border border-green-800 h-8 w-8 flex justify-center items-center text-center  uppercase font-bold">
                <span>{friend && friend.username.charAt(0)}</span>
              </div>
              <div className="capitalize font-semibold">
                {friend && friend.username}
              </div>
              {isFriendOnline ? (
                <span className="ml-2 text-green-700 text-xs font-bold">
                  Online
                </span>
              ) : (
                <span className="ml-2 text-red-700 text-xs font-bold">
                  Offline
                </span>
              )}
            </div>
            {/* btns */}
            <div
              className="border-green-950 border p-1  rounded-sm text-green-950 cursor-pointer"
              onClick={() => router.push("/main")}
            >
              <X className="" size={15} />
            </div>
          </div>
          {/* messages */}
          <Messages receiverId={params.id as string} />

          {/* input */}
          <SendMessage receiverId={params.id as string} />
        </>
      )}
    </div>
  );
}

export default UserDynamicPage;
