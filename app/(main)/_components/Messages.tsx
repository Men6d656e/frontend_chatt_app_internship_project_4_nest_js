"use client";
import { getSocket } from "@/utils/socket";
import { API_BASE_URL } from "@/constant/api";
import {
  MainScreen,
  Messages as MessagesType,
  usemainScreenStore,
} from "@/store/main";
import React, { useEffect, useState } from "react";

function Messages({ receiverId }: { receiverId: string }) {
  const [mesages, setmesages] = useState<MessagesType[]>();
  const setAllFriendMessages = usemainScreenStore(
    (state: MainScreen) => state.setWithoutAppendMessages
  );
  const friendMessages = usemainScreenStore(
    (state: MainScreen) => state.friendMessages
  );
  const setFriendMessages = usemainScreenStore(
    (state: MainScreen) => state.setFriendMessages
  );

  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    setmesages(friendMessages);
    scrollToBottom();
  }, [friendMessages]);

  useEffect(() => {
    scrollToBottom();
  }, [mesages]);

  useEffect(() => {
    const getTheMessages = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/messages/get`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            receiverId,
          }),
          credentials: "include",
        });
        const response = await res.json();
        // console.log(response);
        if (response.success && Array.isArray(response.data)) {
          setAllFriendMessages(response.data);
        } else {
          // console.log(response.message);
        }
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };
    getTheMessages();
    // Listen for new messages from the server
    const socket = getSocket();
    socket.on("new-message-saved", (newMessage) => {
      // Check if the new message is for the current chat
      const isForThisChat =
        newMessage.senderId._id === receiverId ||
        newMessage.receiverId._id === receiverId;

      if (isForThisChat) {
        setFriendMessages(newMessage);
      }
    });

    return () => {
      // Clean up the listener when the component unmounts
      socket.off("new-message-saved");
    };
  }, [receiverId]);

  return (
    <div className="p-5 w-full flex flex-col space-y-4 overflow-y-auto flex-1">
      {mesages && mesages.length > 0 ? (
        <>
          {mesages.map((messag, idx) => {
            const isittheReceiver = messag.receiverId._id === receiverId;
            return (
              <div
                key={idx}
                className={`flex ${
                  isittheReceiver ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`flex flex-col max-w-sm px-4 py-2 rounded-lg shadow-md ${
                    isittheReceiver
                      ? "bg-green-600 text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  <p
                    className={`text-sm ${
                      isittheReceiver ? "text-right" : "text-left"
                    }`}
                  >
                    <span className="font-semibold text-xs opacity-70">
                      {messag.senderId.username}
                    </span>
                  </p>
                  <p
                    className={`${
                      isittheReceiver ? "text-right" : "text-left"
                    }`}
                  >
                    {messag.text}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </>
      ) : (
        <div className="text-center">
          <span className="bg-green-200 px-5 py-2 rounded-sm ">
            no messages yet!
          </span>
        </div>
      )}
    </div>
  );
}

export default Messages;
