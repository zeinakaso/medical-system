// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import echo from "../../echo";
// import EmojiPicker from "emoji-picker-react";

// const API_BASE = "http://127.0.0.1:8000/api";

// export default function MedicalChatPage() {
//   const [conversations, setConversations] = useState([]);
//   const [selectedConversation, setSelectedConversation] =
//     useState(null);

//   const [messages, setMessages] = useState([]);
//   const [messageText, setMessageText] = useState("");

//   const [currentUser, setCurrentUser] = useState(null);

//   const [loadingMessages, setLoadingMessages] =
//     useState(false);

//   const [sending, setSending] = useState(false);

//   const [search, setSearch] = useState("");

//   const [showEmojiPicker, setShowEmojiPicker] =
//     useState(false);

//   const messagesRef = useRef(null);

//   const token = localStorage.getItem("token");
// const [file, setFile] = useState(null);
  
// const [previewImage, setPreviewImage] = useState(null);
// const [zoom, setZoom] = useState(1);
// const [position, setPosition] = useState({ x: 0, y: 0 });
// const isDragging = useRef(false);
// const startPos = useRef({ x: 0, y: 0 });


// const [editingMessage, setEditingMessage] = useState(null);
// const [editText, setEditText] = useState("");
//   // =========================================================
//   // AUTH HEADERS
//   // =========================================================
//   const authHeaders = {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   };


// const openPreview = (img) => {
//   setPreviewImage(img);
//   setZoom(1);
//   setPosition({ x: 0, y: 0 });
// };


// // eslint-disable-next-line no-unused-vars
// const updateMessage = async () => {
//   try {
//     const res = await axios.patch(
//       `${API_BASE}/messages/${editingMessage.id}`,
//       { body: editText },
//       authHeaders
//     );

//     setMessages((prev) =>
//       prev.map((m) =>
//         m.id === editingMessage.id ? res.data.data : m
//       )
//     );

//     setEditingMessage(null);
//     setEditText("");
//   } catch (err) {
//     console.error(err);
//   }
// };
//   // =========================================================
//   // AUTO SCROLL
//   // =========================================================
//   const scrollBottom = () => {
//     if (messagesRef.current) {
//       messagesRef.current.scrollTop =
//         messagesRef.current.scrollHeight;
//     }
//   };

//   useEffect(() => {
//     scrollBottom();
//   }, [messages]);

//   // =========================================================
//   // CURRENT USER
//   // =========================================================
//   const fetchCurrentUser = async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/me`,
//         authHeaders
//       );

//       setCurrentUser(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // GET CONVERSATIONS
//   // =========================================================
//   const fetchConversations = async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/conversations`,
//         authHeaders
//       );

//       setConversations(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // GET MESSAGES
//   // =========================================================
//   const fetchMessages = async (conversationId) => {
//     try {
//       setLoadingMessages(true);

//       const res = await axios.get(
//         `${API_BASE}/conversations/${conversationId}/messages`,
//         authHeaders
//       );

//       setMessages(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoadingMessages(false);
//     }
//   };

//   // =========================================================
//   // OPEN CONVERSATION
//   // =========================================================
//   const openConversation = async (conv) => {
//     setSelectedConversation(conv);

//     await fetchMessages(conv.id);

//     try {
//       await axios.post(
//         `${API_BASE}/conversations/${conv.id}/mark-as-read`,
//         {},
//         authHeaders
//       );

//       setConversations((prev) =>
//         prev.map((c) =>
//           c.id === conv.id
//             ? { ...c, unread_count: 0 }
//             : c
//         )
//       );
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // =========================================================
//   // SEND MESSAGE
//   // =========================================================
//   const sendMessage = async () => {
//   if (
//     (!messageText.trim() && !file) ||
//     !selectedConversation ||
//     sending
//   )
//     return;

//   try {
//     setSending(true);

//     const formData = new FormData();

//     if (messageText.trim()) {
//       formData.append("body", messageText);
//     }

//     if (file) {
//       formData.append("attachment", file);
//     }

//     const res = await axios.post(
//       `${API_BASE}/conversations/${selectedConversation.id}/messages`,
//       formData,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "multipart/form-data",
//         },
//       }
//     );

//     const newMessage = res.data.data;

//     setMessages((prev) => [...prev, newMessage]);

//     setConversations((prev) =>
//       prev.map((conv) =>
//         conv.id === selectedConversation.id
//           ? {
//               ...conv,
//               last_message: newMessage,
//             }
//           : conv
//       )
//     );

//     setMessageText("");
//     setFile(null);
//     setShowEmojiPicker(false);
//   } catch (err) {
//     console.error(err);
//   } finally {
//     setSending(false);
//   }
// };

//   // =========================================================
//   // ENTER SEND
//   // =========================================================
//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   };

//   // =========================================================
//   // EMOJI SELECT
//   // =========================================================
//   const handleEmojiClick = (emojiData) => {
//     setMessageText(
//       (prev) => prev + emojiData.emoji
//     );
//   };

//   // =========================================================
//   // REALTIME
//   // =========================================================
//   useEffect(() => {
//     if (!selectedConversation) return;

//     const channel = echo.channel(
//       `conversation.${selectedConversation.id}`
//     );

//     channel.listen(".message.sent", (e) => {
//       const newMessage = e.message;

//       setMessages((prev) => {
//         const exists = prev.find(
//           (m) => m.id === newMessage.id
//         );

//         if (exists) return prev;

//         return [...prev, newMessage];
//       });

//       setConversations((prev) =>
//         prev.map((conv) =>
//           conv.id === selectedConversation.id
//             ? {
//                 ...conv,
//                 last_message: newMessage,
//               }
//             : conv
//         )
//       );
//     });

//     return () => {
//       echo.leave(
//         `conversation.${selectedConversation.id}`
//       );
//     };
//   }, [selectedConversation]);

//   // =========================================================
//   // INIT
//   // =========================================================
//   useEffect(() => {
//     fetchCurrentUser();
//     fetchConversations();
//   }, []);

//   // =========================================================
//   // FILTER CONVERSATIONS
//   // =========================================================
//   const filteredConversations =
//     conversations.filter((conv) => {
//       const otherName =
//         conv.patient?.user?.name ||
//         conv.doctor?.user?.name ||
//         "";

//       return otherName
//         .toLowerCase()
//         .includes(search.toLowerCase());
//     });

//   // =========================================================
//   // GET OTHER USER
//   // =========================================================
//   const getOtherUser = (conv) => {

//   if (!currentUser) return null;

//   // إذا المستخدم الحالي هو الطبيب
//   if (conv.doctor?.user_id === currentUser.id) {
//     return conv.patient?.user;
//   }

//   // إذا المستخدم الحالي هو المريض
//   if (conv.patient?.user_id === currentUser.id) {
//     return conv.doctor?.user;
//   }

//   return null;
// };

// const getDisplayName = (conv) => {

//   const otherUser = getOtherUser(conv);

//   if (!otherUser) return "Unknown";

//   // إذا المستخدم الحالي مريض → الطرف الآخر طبيب
//   if (conv.doctor?.user_id === otherUser.id) {
//     return `Dr. ${otherUser.name}`;
//   }

//   return otherUser.name;
// };

//   return (
// <div className="h-screen w-full bg-slate-100 text-slate-900 flex overflow-hidden">
//       {/* ===================================================== */}
//       {/* SIDEBAR */}
//       {/* ===================================================== */}
//       <div className="w-[390px] min-w-[390px] bg-white border-r border-slate-200 border-r border-white/10 flex flex-col">

//         {/* HEADER */}
//         <div className="px-6 py-6 border-b border-white/10 bg-slate-50">

//           <div className="flex items-center justify-between">

//             <div>
//               <h1 className="text-2xl font-bold tracking-tight">
//                 Messages
//               </h1>

//               <p className="text-sm text-slate-400 mt-1">
//                 Secure medical communication
//               </p>
//             </div>

//             <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-xl shadow-cyan-500/20 text-xl">
//               💬
//             </div>
//           </div>

//           {/* SEARCH */}
//           <div className="mt-5 relative">

//             <input
//               type="text"
//               placeholder="Search..."
//               value={search}
//               onChange={(e) =>
//                 setSearch(e.target.value)
//               }
// className="w-full bg-white border border-slate-200 text-slate-900 rounded-2xl px-5 py-4 text-sm placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"            />

//             <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
//               🔍
//             </div>
//           </div>
//         </div>

//         {/* CONVERSATIONS */}
//         <div className="flex-1 overflow-y-auto px-3 py-3">

//           {filteredConversations.length === 0 ? (
//             <div className="h-full flex items-center justify-center text-slate-500">
//               No conversations
//             </div>
//           ) : (
//             filteredConversations.map((conv) => {
//               const otherUser =
//                 getOtherUser(conv);

//               const isActive =
//                 selectedConversation?.id ===
//                 conv.id;

//               return (
//                 <div
//                   key={conv.id}
//                   onClick={() =>
//                     openConversation(conv)
//                   }
//                   className={`group cursor-pointer mb-3 rounded-3xl transition-all duration-300 border ${
//                     isActive
//                       ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-500/20 shadow-xl shadow-cyan-500/10"
//                       : "bg-[#1e293b]/40 border-transparent hover:bg-[#1e293b]"
//                   }`}
//                 >

//                   <div className="flex items-center gap-4 p-4">

//                     {/* AVATAR */}
//                     <div className="relative">

//                       <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-xl font-bold shadow-lg">
//                         {otherUser?.name
//                           ?.charAt(0)
//                           ?.toUpperCase()}
//                       </div>

//                       <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-[#111827]" />
//                     </div>

//                     {/* INFO */}
//                     <div className="flex-1 min-w-0">

//                       <div className="flex justify-between items-center">

//                         <h2 className="font-semibold truncate">
//                           {getDisplayName(conv)}
//                         </h2>

//                         {conv.unread_count >
//                           0 && (
//                           <div className="min-w-[24px] h-6 rounded-full bg-cyan-500 text-xs font-bold flex items-center justify-center px-2">
//                             {
//                               conv.unread_count
//                             }
//                           </div>
//                         )}
//                       </div>

//                       <div className="flex justify-between items-center mt-1">

//                         <p className="text-sm text-slate-400 truncate max-w-[200px]">
//                           {conv.last_message
//                             ?.body ||
//                             "Start chatting"}
//                         </p>

//                         {conv.last_message && (
//                           <span className="text-[11px] text-slate-500">
//                             {new Date(
//                               conv.last_message.created_at
//                             ).toLocaleTimeString(
//                               [],
//                               {
//                                 hour:
//                                   "2-digit",
//                                 minute:
//                                   "2-digit",
//                               }
//                             )}
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })
//           )}
//         </div>
//       </div>

//       {/* ===================================================== */}
//       {/* CHAT AREA */}
//       {/* ===================================================== */}
//       <div className="flex-1 flex flex-col relative bg-slate-50">

//         {selectedConversation ? (
//           <>
//             {/* HEADER */}
//             <div className="h-[90px] border-b border-white/10 bg-white/[0.03] backdrop-blur-xl px-8 flex items-center justify-between">

//               <div className="flex items-center gap-4">

//                 <div className="relative">

//                   <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-xl font-bold shadow-lg">
//                     {(
//                        getDisplayName(selectedConversation) || "U"
//                     )
//                       .charAt(0)
//                       .toUpperCase()}
//                   </div>

//                   <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-400 border-2 border-[#0f172a]" />
//                 </div>

//                 <div>
//                   <h2 className="text-lg font-bold">
//                     {
//                        getDisplayName(selectedConversation)
//                     }
//                   </h2>

//                   <p className="text-sm text-green-400">
//                     Online
//                   </p>
//                 </div>
//               </div>

              
//             </div>

//             {/* MESSAGES */}
//             <div
//               ref={messagesRef}
//               className="flex-1 overflow-y-auto px-10 py-8 space-y-5"
//             >

//               {loadingMessages ? (
//                 <div className="h-full flex items-center justify-center text-slate-500">
//                   Loading messages...
//                 </div>
//               ) : (
//                 messages.map((msg) => {
//                   const isMine =
//                     msg.sender_id ===
//                     currentUser?.id;

//                   return (
//                     <div
//                       key={msg.id}
//                       className={`flex ${
//                         isMine
//                           ? "justify-end"
//                           : "justify-start"
//                       }`}
//                     >
//                       <div
//                         className={`max-w-[70%] px-5 py-4 rounded-[28px] shadow-2xl ${
//                           isMine
//                             ? "bg-gradient-to-br from-blue-500 to-indigo-500 text-white rounded-br-md"
//                             : "bg-white/[0.05] border border-white/10 backdrop-blur-xl text-slate-100 rounded-bl-md"
//                         }`}
//                       >
//                         <p className="break-words leading-relaxed text-[15px]">
//                           {msg.body}
//                         </p>
//                         {msg.attachment && (
//   <div className="mt-3">
//     {msg.attachment_type === "image" ? (
//       <img
//   src={msg.attachment}
// onClick={() => openPreview(msg.attachment)}
//   className="mt-2 rounded-xl max-w-[250px] max-h-[250px] object-cover cursor-zoom-in hover:opacity-90 transition"
// />
//     ) : (
//       <a
//         href={msg.attachment}
//         target="_blank"
//         className="text-cyan-300 underline text-sm"
//       >
//         📎 View File
//       </a>
//     )}
//   </div>
// )}

//                         <div
//                           className={`mt-3 text-[11px] flex items-center gap-2 ${
//                             isMine
//                               ? "text-cyan-100"
//                               : "text-slate-400"
//                           }`}
//                         >
//                           <span>
//                             {new Date(
//                               msg.created_at
//                             ).toLocaleTimeString(
//                               [],
//                               {
//                                 hour:
//                                   "2-digit",
//                                 minute:
//                                   "2-digit",
//                               }
//                             )}
//                           </span>

//                           {isMine && (
//                             <span>
//                               ✓✓
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })
//               )}
//             </div>

//             {/* INPUT */}
//             <div className="p-6">

//               <div className="relative bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-[30px] px-5 py-4 shadow-2xl">

//                 {/* EMOJI PICKER */}
//                 {showEmojiPicker && (
//                   <div className="absolute bottom-24 left-0 z-50">

//                     <EmojiPicker
//                       theme="dark"
//                       onEmojiClick={
//                         handleEmojiClick
//                       }
//                     />
//                   </div>
//                 )}

//                 <div className="flex items-end gap-4">

//                   {/* ACTIONS */}
//                   <div className="flex items-center gap-2 pb-2">

//                     {/* EMOJI BUTTON */}
//                     <button
//                       onClick={() =>
//                         setShowEmojiPicker(
//                           (prev) => !prev
//                         )
//                       }
//                       className="w-11 h-11 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center text-xl"
//                     >
//                       😊
//                     </button>

//                     {/* FILE BUTTON */}
//                    <label className="w-11 h-11 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center text-xl cursor-pointer">
//   📎
//   <input
//     type="file"
//     hidden
//     onChange={(e) => setFile(e.target.files[0])}
//   />
// </label>
//                   </div>

//                   {/* TEXTAREA */}
//                   <textarea
//                     rows={1}
//                     value={messageText}
//                     onChange={(e) =>
//                       setMessageText(
//                         e.target.value
//                       )
//                     }
//                     onKeyDown={handleKeyDown}
//                     placeholder="Write your message..."
//                     className="flex-1 bg-transparent border-none outline-none resize-none text-white placeholder:text-slate-500 text-[15px] max-h-[120px]"
//                   />

//                   {/* SEND */}
//                   <button
//                     onClick={sendMessage}
//                     disabled={sending}
//                     className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 hover:scale-105 transition-all duration-300 flex items-center justify-center shadow-2xl shadow-cyan-500/30 text-xl"
//                   >
//                     {sending
//                       ? "..."
//                       : "➤"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </>
//         ) : (
//           <div className="flex-1 flex items-center justify-center">

//             <div className="text-center">

//               <div className="w-32 h-32 rounded-[40px] bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center text-6xl mx-auto shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
//                 💬
//               </div>

//               <h1 className="text-4xl font-bold mt-8 bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
//                 Medical Messaging Platform
//               </h1>

//               <p className="text-slate-400 mt-4 text-lg">
//                 Secure real-time communication
//                 between doctors and patients
//               </p>
//             </div>
//           </div>
//         )}
//       </div>
//      {previewImage && (
//   <div
//     className="fixed inset-0 bg-black/80 flex items-center justify-center z-[9999]"
//     onClick={() => setPreviewImage(null)}
//   >
//     <div
//       className="relative w-[85vw] h-[85vh] flex items-center justify-center overflow-hidden"
//       onClick={(e) => e.stopPropagation()}
//       onWheel={(e) => {
//         e.preventDefault();

//         setZoom((prev) => {
//           let newZoom = prev + (e.deltaY < 0 ? 0.1 : -0.1);
//           return Math.min(Math.max(newZoom, 1), 3);
//         });
//       }
//     }
//     onMouseDown={(e) => {
//   isDragging.current = true;
//   startPos.current = {
//     x: e.clientX - position.x,
//     y: e.clientY - position.y
//   };
// }}
// onMouseUp={() => (isDragging.current = false)}
// onMouseMove={(e) => {
//   if (!isDragging.current) return;

//   setPosition({
//     x: e.clientX - startPos.current.x,
//     y: e.clientY - startPos.current.y
//   });
// }}
//     >
//       <img
//         src={previewImage}
//         draggable={false}
//         className="transition-transform duration-100 ease-out max-h-full max-w-full cursor-grab"
//         style={{
//           transform: `scale(${zoom}) translate(${position.x}px, ${position.y}px)`
//         }}
//       />
//     </div>
//   </div>
// )}
//     </div>
//   );
// }

// ***********************************************************************************************************


import { useEffect, useRef, useState } from "react";
import axios from "axios";
import echo from "../../echo";
import EmojiPicker from "emoji-picker-react";
import {
  Pencil,
  Trash2,
} from "lucide-react";

const API_BASE = "http://127.0.0.1:8000/api";

export default function MedicalChatPage() {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] =
    useState(null);

  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");

  const [currentUser, setCurrentUser] = useState(null);

  const [loadingMessages, setLoadingMessages] =
    useState(false);

  const [sending, setSending] = useState(false);

  const [search, setSearch] = useState("");

  const [showEmojiPicker, setShowEmojiPicker] =
    useState(false);

  const messagesRef = useRef(null);

  const token = localStorage.getItem("token");
const [file, setFile] = useState(null);
  
const [previewImage, setPreviewImage] = useState(null);
const [zoom, setZoom] = useState(1);
const [position, setPosition] = useState({ x: 0, y: 0 });
const isDragging = useRef(false);
const startPos = useRef({ x: 0, y: 0 });


const [editingMessage, setEditingMessage] = useState(null);
const [editText, setEditText] = useState("");

const [hoveredMessage, setHoveredMessage] = useState(null);
  // =========================================================
  // AUTH HEADERS
  // =========================================================
  const authHeaders = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };


const openPreview = (img) => {
  setPreviewImage(img);
  setZoom(1);
  setPosition({ x: 0, y: 0 });
};


// eslint-disable-next-line no-unused-vars
const updateMessage = async () => {
  try {
    const res = await axios.patch(
      `${API_BASE}/messages/${editingMessage.id}`,
      { body: editText },
      authHeaders
    );

    setMessages((prev) =>
      prev.map((m) =>
        m.id === editingMessage.id ? res.data.data : m
      )
    );

    setEditingMessage(null);
    setEditText("");
  } catch (err) {
    console.error(err);
  }
};
  // =========================================================
  // AUTO SCROLL
  // =========================================================
  const scrollBottom = () => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop =
        messagesRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollBottom();
  }, [messages]);

  // =========================================================
  // CURRENT USER
  // =========================================================
  const fetchCurrentUser = async () => {
    try {
      const res = await axios.get(
        `${API_BASE}/me`,
        authHeaders
      );

      setCurrentUser(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // =========================================================
  // GET CONVERSATIONS
  // =========================================================
  const fetchConversations = async () => {
    try {
      const res = await axios.get(
        `${API_BASE}/conversations`,
        authHeaders
      );

      setConversations(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  // =========================================================
  // GET MESSAGES
  // =========================================================
  const fetchMessages = async (conversationId) => {
    try {
      setLoadingMessages(true);

      const res = await axios.get(
        `${API_BASE}/conversations/${conversationId}/messages`,
        authHeaders
      );

      setMessages(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMessages(false);
    }
  };

  // =========================================================
  // OPEN CONVERSATION
  // =========================================================
  const openConversation = async (conv) => {
    setSelectedConversation(conv);

    await fetchMessages(conv.id);

    try {
      await axios.post(
        `${API_BASE}/conversations/${conv.id}/mark-as-read`,
        {},
        authHeaders
      );

      setConversations((prev) =>
        prev.map((c) =>
          c.id === conv.id
            ? { ...c, unread_count: 0 }
            : c
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  // =========================================================
  // SEND MESSAGE
  // =========================================================
  const sendMessage = async () => {
  if (
    (!messageText.trim() && !file) ||
    !selectedConversation ||
    sending
  )
    return;

  try {
    setSending(true);

    const formData = new FormData();

    if (messageText.trim()) {
      formData.append("body", messageText);
    }

    if (file) {
      formData.append("attachment", file);
    }

    const res = await axios.post(
      `${API_BASE}/conversations/${selectedConversation.id}/messages`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    const newMessage = res.data.data;

    setMessages((prev) => [...prev, newMessage]);

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === selectedConversation.id
          ? {
              ...conv,
              last_message: newMessage,
            }
          : conv
      )
    );

    setMessageText("");
    setFile(null);
    setShowEmojiPicker(false);
  } catch (err) {
    console.error(err);
  } finally {
    setSending(false);
  }
};

  // =========================================================
  // ENTER SEND
  // =========================================================
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // =========================================================
  // EMOJI SELECT
  // =========================================================
  const handleEmojiClick = (emojiData) => {
    setMessageText(
      (prev) => prev + emojiData.emoji
    );
  };

  // =========================================================
  // REALTIME
  // =========================================================
  useEffect(() => {
    if (!selectedConversation) return;

    const channel = echo.channel(
      `conversation.${selectedConversation.id}`
    );

    channel.listen(".message.sent", (e) => {
      const newMessage = e.message;

      setMessages((prev) => {
        const exists = prev.find(
          (m) => m.id === newMessage.id
        );

        if (exists) return prev;

        return [...prev, newMessage];
      });

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === selectedConversation.id
            ? {
                ...conv,
                last_message: newMessage,
              }
            : conv
        )
      );
    });

    return () => {
      echo.leave(
        `conversation.${selectedConversation.id}`
      );
    };
  }, [selectedConversation]);

  // =========================================================
  // INIT
  // =========================================================
  useEffect(() => {
    fetchCurrentUser();
    fetchConversations();
  }, []);

  // =========================================================
  // FILTER CONVERSATIONS
  // =========================================================
  const filteredConversations =
    conversations.filter((conv) => {
      const otherName =
        conv.patient?.user?.name ||
        conv.doctor?.user?.name ||
        "";

      return otherName
        .toLowerCase()
        .includes(search.toLowerCase());
    });

  // =========================================================
  // GET OTHER USER
  // =========================================================
  const getOtherUser = (conv) => {

  if (!currentUser) return null;

  // إذا المستخدم الحالي هو الطبيب
  if (conv.doctor?.user_id === currentUser.id) {
    return conv.patient?.user;
  }

  // إذا المستخدم الحالي هو المريض
  if (conv.patient?.user_id === currentUser.id) {
    return conv.doctor?.user;
  }

  return null;
};

const getDisplayName = (conv) => {

  const otherUser = getOtherUser(conv);

  if (!otherUser) return "Unknown";

  // إذا المستخدم الحالي مريض → الطرف الآخر طبيب
  if (conv.doctor?.user_id === otherUser.id) {
    return `Dr. ${otherUser.name}`;
  }

  return otherUser.name;
};

  return (
<div className="h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
   <div className="h-full flex overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl">
      {/* ===================================================== */}
      {/* SIDEBAR */}
      {/* ===================================================== */}
     <div className="w-[420px] min-w-[420px] bg-white border-r border-slate-100 shadow-xl flex flex-col">

        {/* HEADER */}
        <div className="px-6 py-6 border-b border-white/10 bg-slate-50">

          <div className="flex items-center justify-between">

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Messages
              </h1>

              <p className="text-sm text-slate-400 mt-1">
                Secure medical communication
              </p>
            </div>

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-xl shadow-cyan-500/20 text-xl">
              💬
            </div>
          </div>

          {/* SEARCH */}
          <div className="mt-5 relative">

            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
className="w-full bg-white border border-slate-200 text-slate-900 rounded-2xl px-5 py-4 text-sm placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"            />

            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
              🔍
            </div>
          </div>
        </div>





        {/* CONVERSATIONS */}
        <div className="flex-1 overflow-y-auto px-3 py-3">

          {filteredConversations.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-500">
              No conversations
            </div>
          ) : (
            filteredConversations.map((conv) => {
              const otherUser =
                getOtherUser(conv);

              const isActive =
                selectedConversation?.id ===
                conv.id;

              return (
                <div
                  key={conv.id}
                  onClick={() =>
                    openConversation(conv)
                  }
                  className={`group cursor-pointer mb-3 rounded-3xl transition-all duration-300 border ${
                    isActive
? "bg-blue-50 border-blue-200 shadow-md"
: "bg-white border-transparent hover:bg-slate-50 hover:border-slate-200"
                  }`}
                >

                  <div className="flex items-center gap-4 p-4">

                    {/* AVATAR */}
                    <div className="relative">

                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-xl font-bold shadow-lg">
                        {otherUser?.name
                          ?.charAt(0)
                          ?.toUpperCase()}
                      </div>

                      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-[#111827]" />
                    </div>

                    {/* INFO */}
                    <div className="flex-1 min-w-0">

                      <div className="flex justify-between items-center">

                        <h2 className="font-semibold truncate">
                          {getDisplayName(conv)}
                        </h2>

                        {conv.unread_count >
                          0 && (
                          <div className="min-w-[24px] h-6 rounded-full bg-cyan-500 text-xs font-bold flex items-center justify-center px-2">
                            {
                              conv.unread_count
                            }
                          </div>
                        )}
                      </div>

                      <div className="flex justify-between items-center mt-1">

                        <p className="text-sm text-slate-400 truncate max-w-[200px]">
                          {conv.last_message
                            ?.body ||
                            "Start chatting"}
                        </p>

                        {conv.last_message && (
                          <span className="text-[11px] text-slate-500">
                            {new Date(
                              conv.last_message.created_at
                            ).toLocaleTimeString(
                              [],
                              {
                                hour:
                                  "2-digit",
                                minute:
                                  "2-digit",
                              }
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ===================================================== */}
      {/* CHAT AREA */}
      {/* ===================================================== */}
      <div className="flex-1 flex flex-col relative bg-slate-50 px-8 py-6">

        {selectedConversation ? (
          <>
            {/* HEADER */}
            <div className="
h-[90px]
bg-white
border
border-slate-200
rounded-3xl
px-8
flex
items-center
justify-between
shadow-sm
mb-5
">
              <div className="flex items-center gap-4">

                <div className="relative">

                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-xl font-bold shadow-lg">
                    {(
                       getDisplayName(selectedConversation) || "U"
                    )
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-400 border-2 border-[#0f172a]" />
                </div>

                <div>
                  <h2 className="text-lg font-bold">
                    {
                       getDisplayName(selectedConversation)
                    }
                  </h2>

                  <p className="text-sm text-green-400">
                    Online
                  </p>
                </div>
              </div>

              
            </div>

            {/* MESSAGES */}
            <div
              ref={messagesRef}
              className="flex-1 overflow-y-auto px-10 py-8 space-y-5"
            >

              {loadingMessages ? (
                <div className="h-full flex items-center justify-center text-slate-500">
                  Loading messages...
                </div>
              ) : (
                messages.map((msg) => {
                  const isMine =
                    msg.sender_id ===
                    currentUser?.id;

                  return (
                    <div
                      key={msg.id}
  onMouseEnter={() => setHoveredMessage(msg.id)}
  onMouseLeave={() => setHoveredMessage(null)}

                      className={`flex ${
                        isMine
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`relative max-w-[70%] px-5 py-4 rounded-[24px] shadow-md ${
  isMine
    ? "bg-blue-600 text-white rounded-br-md"
    : "bg-white border border-slate-200 text-slate-800 rounded-bl-md"
}`}
                      >





 {isMine && hoveredMessage === msg.id && (
  <div
    className="
    absolute
    -left-24
    top-1/2
    -translate-y-1/2
    flex
    items-center
    gap-2
    opacity-100
    animate-in
    fade-in
    duration-200
    "
  >
    <button
      onClick={() => {
        setEditingMessage(msg);
        setEditText(msg.body);
      }}
      className="
      w-10
      h-10
      rounded-full
      bg-white
      border
      border-slate-200
      shadow-lg
      flex
      items-center
      justify-center
      text-slate-600
      hover:bg-blue-50
      hover:text-blue-600
      hover:scale-110
      transition-all
      duration-200
      "
    >
      <Pencil size={16} />
    </button>

    <button
      className="
      w-10
      h-10
      rounded-full
      bg-white
      border
      border-slate-200
      shadow-lg
      flex
      items-center
      justify-center
      text-slate-600
      hover:bg-red-50
      hover:text-red-600
      hover:scale-110
      transition-all
      duration-200
      "
    >
      <Trash2 size={16} />
    </button>
  </div>
)}




                        <p className="break-words leading-relaxed text-[15px]">
                          {msg.body}
                        </p>
                        {msg.attachment && (
  <div className="mt-3">
    {msg.attachment_type === "image" ? (
      <img
  src={msg.attachment}
onClick={() => openPreview(msg.attachment)}
  className="
mt-2
rounded-2xl
border
border-slate-200
shadow-lg
max-w-[250px]
max-h-[250px]
object-cover
cursor-zoom-in
hover:scale-[1.02]
transition
"
/>
    ) : (
      <a
        href={msg.attachment}
        target="_blank"
        className="text-cyan-300 underline text-sm"
      >
        📎 View File
      </a>
    )}
  </div>
)}

                        <div
                          className={`mt-3 text-[11px] flex items-center gap-2 ${
                            isMine
                              ? "text-cyan-100"
                              : "text-slate-400"
                          }`}
                        >
                          <span>
                            {new Date(
                              msg.created_at
                            ).toLocaleTimeString(
                              [],
                              {
                                hour:
                                  "2-digit",
                                minute:
                                  "2-digit",
                              }
                            )}
                          </span>

                          {isMine && (
                            <span>
                              ✓✓
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* INPUT */}
            <div className="p-6">

              <div className="relative bg-white backdrop-blur-xl border border-slate-200 rounded-[30px] px-5 py-4 shadow-lg">

                {/* EMOJI PICKER */}
                {showEmojiPicker && (
                  <div className="absolute bottom-24 left-0 z-50">

                    <EmojiPicker
                      theme="dark"
                      onEmojiClick={
                        handleEmojiClick
                      }
                    />
                  </div>
                )}

                <div className="flex items-end gap-4">

                  {/* ACTIONS */}
                  <div className="flex items-center gap-2 pb-2">

                    {/* EMOJI BUTTON */}
                    <button
                      onClick={() =>
                        setShowEmojiPicker(
                          (prev) => !prev
                        )
                      }
                      className="w-11 h-11 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center text-xl"
                    >
                      😊
                    </button>

                    {/* FILE BUTTON */}
                   <label className="w-11 h-11 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center text-xl cursor-pointer">
  📎
  <input
    type="file"
    hidden
    onChange={(e) => setFile(e.target.files[0])}
  />
</label>
                  </div>

                  {/* TEXTAREA */}
                  <textarea
  rows={1}
  value={messageText}
  onChange={(e) => setMessageText(e.target.value)}
  onKeyDown={handleKeyDown}
  placeholder="Write your message..."
  className="
    flex-1
    h-12
    py-2.5
    bg-transparent
    resize-none
    outline-none
    text-[15px]
    text-slate-800
    placeholder:text-slate-400
  "
/>

                  {/* SEND */}
                  <button
                    onClick={sendMessage}
                    disabled={sending}
                    className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 hover:scale-105 transition-all duration-300 flex items-center justify-center shadow-2xl shadow-cyan-500/30 text-xl"
                  >
                    {sending
                      ? "..."
                      : "➤"}
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">

            <div className="text-center">

              <div className="w-32 h-32 rounded-[40px] bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center text-6xl mx-auto shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
                💬
              </div>

              <h1 className="text-4xl font-bold mt-8 bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Medical Messaging Platform
              </h1>

              <p className="text-slate-400 mt-4 text-lg">
                Secure real-time communication
                between doctors and patients
              </p>
            </div>
          </div>
        )}
      </div>
     {previewImage && (
  <div
    className="fixed inset-0 bg-black/80 flex items-center justify-center z-[9999]"
    onClick={() => setPreviewImage(null)}
  >
    <div
      className="relative w-[85vw] h-[85vh] flex items-center justify-center overflow-hidden"
      onClick={(e) => e.stopPropagation()}
      onWheel={(e) => {
        e.preventDefault();

        setZoom((prev) => {
          let newZoom = prev + (e.deltaY < 0 ? 0.1 : -0.1);
          return Math.min(Math.max(newZoom, 1), 3);
        });
      }
    }
    onMouseDown={(e) => {
  isDragging.current = true;
  startPos.current = {
    x: e.clientX - position.x,
    y: e.clientY - position.y
  };
}}
onMouseUp={() => (isDragging.current = false)}
onMouseMove={(e) => {
  if (!isDragging.current) return;

  setPosition({
    x: e.clientX - startPos.current.x,
    y: e.clientY - startPos.current.y
  });
}}
    >
      <img
        src={previewImage}
        draggable={false}
        className="transition-transform duration-100 ease-out max-h-full max-w-full cursor-grab"
        style={{
          transform: `scale(${zoom}) translate(${position.x}px, ${position.y}px)`
        }}
      />
    </div>
  </div>
)}



{editingMessage && (
  <div className="fixed inset-0 z-[99999] flex items-center justify-center">

    {/* BACKDROP */}
    <div
      className="absolute inset-0 bg-black/40 backdrop-blur-md"
      onClick={() => setEditingMessage(null)}
    />

    {/* MODAL */}
    <div className="
      relative
      w-[520px]
      overflow-hidden
      rounded-[32px]
      bg-white
      shadow-[0_25px_80px_rgba(0,0,0,0.18)]
      border
      border-slate-200
      animate-in
      fade-in
      zoom-in-95
    ">

      {/* TOP GRADIENT */}
      <div className="h-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500" />

      {/* HEADER */}
      <div className="px-7 pt-6 pb-4 flex items-center justify-between">

        <div className="flex items-center gap-4">

          <div
            className="
            w-14
            h-14
            rounded-2xl
            bg-gradient-to-br
            from-cyan-500
            to-blue-600
            flex
            items-center
            justify-center
            text-white
            text-2xl
            shadow-lg
          "
          >
            ✏️
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-800">
              Edit Message
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Update your message before saving.
            </p>
          </div>
        </div>

        <button
          onClick={() => setEditingMessage(null)}
          className="
          w-10
          h-10
          rounded-xl
          hover:bg-slate-100
          transition
          text-slate-500
          text-lg
          "
        >
          ✕
        </button>
      </div>

      {/* BODY */}
      <div className="px-7">

        <textarea
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          placeholder="Type your message..."
          className="
            w-full
            min-h-[180px]
            resize-none
            rounded-2xl
            border
            border-slate-200
            bg-slate-50
            p-5
            text-slate-800
            text-[15px]
            leading-relaxed
            outline-none
            focus:border-blue-500
            focus:ring-4
            focus:ring-blue-100
            transition
          "
        />
      </div>

      {/* FOOTER */}
      <div className="
        mt-6
        px-7
        py-5
        bg-slate-50
        border-t
        border-slate-100
        flex
        justify-end
        gap-3
      ">

        <button
          onClick={() => setEditingMessage(null)}
          className="
            px-5
            py-3
            rounded-2xl
            bg-white
            border
            border-slate-200
            text-slate-700
            font-medium
            hover:bg-slate-50
            transition
          "
        >
          Cancel
        </button>

        <button
          onClick={updateMessage}
          className="
            px-6
            py-3
            rounded-2xl
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
            text-white
            font-semibold
            shadow-lg
            hover:scale-[1.02]
            hover:shadow-xl
            transition-all
          "
        >
          Save Changes
        </button>

      </div>
    </div>
  </div>
)}


    </div>
    </div>
    
  );
}