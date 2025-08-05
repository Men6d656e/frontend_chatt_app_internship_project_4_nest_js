"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SendHorizontal } from "lucide-react";
import React, { useState } from "react";
import { MainScreen, usemainScreenStore } from "@/store/main";
import { getSocket } from "@/utils/socket"; 

function SendMessage({ receiverId }: { receiverId: string }) {
  const [message, setmessage] = useState<string>("");

  const setFriendMessages = usemainScreenStore(
    (state: MainScreen) => state.setFriendMessages
  );

  const currentUser = usemainScreenStore((state) => state.currentUser);

  const currentUserId = currentUser?._id;

  const submit = async () => {
    if (message.trim() !== "" && currentUserId?.trim() !== "") {
      // console.log(message);
      const socket = getSocket();
      const messageToSend = {
        senderId: currentUserId,
        receiverId,
        text: message.trim(),
      };
      socket.emit("send-message", messageToSend);
      // setFriendMessages({
      //   _id: `temp-${Date.now()}`, 
      //   senderId: { _id: currentUserId, username: "You" }, 
      //   receiverId: { _id: receiverId, username: "Friend's Username" }, 
      //   text: messageToSend.text,
      // });
      // const res = await fetch(`${API_BASE_URL}/api/messages/new`, {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify({
      //     message,
      //     receiverId: receiverId,
      //   }),
      //   credentials: "include",
      // });

      // const response = await res.json();
      // // console.log(response);
      // if (response.success) {
      //   // setFriendMessages(response.data);
      // } else {
      //   toast.error(response.message);
      // }

      setmessage("");
    }
  };

  return (
    <div className="mt-auto p-3 flex border-t-2 gap-3">
      <Input
        type="text"
        placeholder="Type a message"
        value={message}
        onChange={(e) => setmessage(e.target.value)}
      />
      <Button
        className="w-[70px] hover:bg-green-900 cursor-pointer bg-green-600"
        onClick={submit}
        disabled={!message.trim()}
      >
        <SendHorizontal />
      </Button>
    </div>
  );
}

export default SendMessage;
