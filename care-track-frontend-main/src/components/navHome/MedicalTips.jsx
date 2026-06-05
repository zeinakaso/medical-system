// import {
//   Search,
//   Mail,
//   Phone,
//   Calendar,
//   Stethoscope,
//   ArrowRight,
// } from "lucide-react";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// export default function MedicalTips() {

//   const navigate = useNavigate();
//   const [selectedDoctor, setSelectedDoctor] = useState(null);
//   const [search, setSearch] = useState("");

// const [contactForm, setContactForm] = useState({
//   name: "",
//   email: "",
//   subject: "",
//   message: "",
// });
// const sendConsultation = async () => {
//   try {

//     // eslint-disable-next-line no-unused-vars
//     const response = await axios.post(
//       "http://127.0.0.1:8000/api/contact-doctor",
//       {
//         doctor_email: selectedDoctor.email,
//         name: contactForm.name,
//         email: contactForm.email,
//         subject: contactForm.subject,
//         message: contactForm.message,
//       }
//     );

//     alert("Consultation sent successfully");

//     setSelectedDoctor(null);

//     setContactForm({
//       name: "",
//       email: "",
//       subject: "",
//       message: "",
//     });

//   } catch (error) {
//     console.error(error);

//     alert("Failed to send consultation");
//   }
// };

//   const tips = [
//     {
//       id: 1,
//       doctor: {
//         name: "Ahmed Hassan",
//         email: "ahmed@hospital.com",
//         phone: "+963 999 123 456",
//         specialty: "Cardiologist",
//       },
//       content:
//         "Drink at least 2 liters of water every day to maintain healthy hydration and support kidney function.",
//       created_at: "2026-06-04",
//     },
//     {
//       id: 2,
//       doctor: {
//         name: "Sarah Ali",
//         email: "sarah@hospital.com",
//         phone: "+963 999 555 777",
//         specialty: "Nutrition Specialist",
//       },
//       content:
//         "Walking for 30 minutes daily can significantly improve cardiovascular health and reduce stress.",
//       created_at: "2026-06-03",
//     },
//   ];

//   const filteredTips = tips.filter((tip) => {
//   const q = search.toLowerCase();

//   return (
//     tip.doctor.name.toLowerCase().includes(q) ||
//     tip.doctor.specialty.toLowerCase().includes(q) ||
//     tip.content.toLowerCase().includes(q)
//   );
// });

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">

//       {/* floating background blobs */}
//       <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl animate-pulse" />
//       <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />

//       {/* HERO */}
//       <div className="relative overflow-hidden">

//   <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700" />

//   <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl animate-pulse" />

//   <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-300/10 rounded-full blur-3xl animate-pulse" />

//   <div className="relative max-w-7xl mx-auto px-8 py-12">

//     <div className="flex items-center justify-between">

//       <div>

//         <h1 className="text-5xl font-bold text-white">
//           Medical Tips Center
//         </h1>

//         <p className="mt-3 text-blue-100 text-lg">
//           Trusted medical recommendations from verified healthcare professionals.
//         </p>

//       </div>

//       <button
//         onClick={() => navigate("/")}
//         className="
//         group
//         px-6
//         py-4
//         rounded-2xl
//         bg-white/15
//         backdrop-blur-xl
//         text-white
//         border
//         border-white/20
//         hover:bg-white/20
//         transition
//         "
//       >
//         ← Back Home
//       </button>

//     </div>

//   </div>

// </div>

//       {/* SEARCH */}
//       <div className="max-w-7xl mx-auto px-8 -mt-6 relative z-10">

//   <div className="
//     bg-white/90
//     backdrop-blur-xl
//     rounded-3xl
//     border
//     border-slate-200
//     shadow-xl
//     p-5
//   ">

//     <div className="relative">

//       <Search
//         size={18}
//         className="
//         absolute
//         left-5
//         top-1/2
//         -translate-y-1/2
//         text-slate-400
//       "
//       />

//       <input
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         placeholder="Search doctors, specialties or tips..."
//         className="
//         w-full
//         pl-12
//         pr-5
//         py-4
//         rounded-2xl
//         border
//         border-slate-200
//         outline-none
//         focus:ring-4
//         focus:ring-blue-100
//         focus:border-blue-500
//         "
//       />

//     </div>

//   </div>

// </div>

//       {/* TIPS */}
//      <div className="max-w-7xl mx-auto px-8 py-10">

//   <div
//     className="
//     bg-white
//     rounded-[32px]
//     border
//     border-slate-200
//     shadow-xl
//     overflow-hidden
//   "
//   >

//     <table className="w-full">

//       <thead>

//         <tr className="bg-slate-50">

//           <th className="text-left px-6 py-5">
//             Doctor
//           </th>

//           <th className="text-left px-6 py-5">
//             Specialty
//           </th>

//           <th className="text-left px-6 py-5">
//             Advice
//           </th>

//           <th className="text-left px-6 py-5">
//             Contact
//           </th>

//         </tr>

//       </thead>

//       <tbody>

//         {filteredTips.map((tip) => (

//           <tr
//             key={tip.id}
//             className="
//             border-t
//             hover:bg-blue-50/50
//             transition
//           "
//           >

//             <td className="px-6 py-5">

//               <div className="flex items-center gap-4">

//                 <div
//                   className="
//                   w-12
//                   h-12
//                   rounded-2xl
//                   bg-gradient-to-br
//                   from-cyan-500
//                   to-blue-600
//                   flex
//                   items-center
//                   justify-center
//                   text-white
//                   font-bold
//                 "
//                 >
//                   {tip.doctor.name.charAt(0)}
//                 </div>

//                 <div>

//                   <p className="font-semibold">
//                     Dr. {tip.doctor.name}
//                   </p>

//                   <p className="text-xs text-green-600">
//                     Verified Doctor
//                   </p>

//                 </div>

//               </div>

//             </td>

//             <td className="px-6 py-5">

//               {tip.doctor.specialty}

//             </td>

//             <td className="px-6 py-5 max-w-[450px]">

//               <p className="line-clamp-2">
//                 {tip.content}
//               </p>

//             </td>

//             <td className="px-6 py-5">

//               <button
//                 onClick={() =>
//                   setSelectedDoctor(tip.doctor)
//                 }
//                 className="
//                 px-4
//                 py-2
//                 rounded-xl
//                 bg-blue-600
//                 text-white
//                 hover:bg-blue-700
//                 transition
//               "
//               >
//                 Contact
//               </button>

//             </td>

//           </tr>

//         ))}

//       </tbody>

//     </table>

//   </div>

// </div>

//       {/* EMAIL MODAL */}
//      {selectedDoctor && (
//   <div
//     className="
//     fixed
//     inset-0
//     z-50
//     flex
//     items-center
//     justify-center
//     bg-black/40
//     backdrop-blur-md
//   "
//   >

//     <div
//       className="
//       w-[650px]
//       bg-white
//       rounded-[32px]
//       shadow-2xl
//       overflow-hidden
//       animate-[fadeIn_0.3s_ease]
//     "
//     >

//       <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-6">

//         <h2 className="text-2xl font-bold text-white">
//           Contact Dr. {selectedDoctor.name}
//         </h2>

//         <p className="text-blue-100 mt-1">
//           Send your consultation request
//         </p>

//       </div>

//       <div className="p-6 space-y-4">

//         <input
//           placeholder="Your Full Name"
//           value={contactForm.name}
//           onChange={(e) =>
//             setContactForm({
//               ...contactForm,
//               name: e.target.value,
//             })
//           }
//           className="
//           w-full
//           border
//           border-slate-200
//           rounded-2xl
//           px-4
//           py-3
//         "
//         />

//         <input
//           placeholder="Your Email"
//           value={contactForm.email}
//           onChange={(e) =>
//             setContactForm({
//               ...contactForm,
//               email: e.target.value,
//             })
//           }
//           className="
//           w-full
//           border
//           border-slate-200
//           rounded-2xl
//           px-4
//           py-3
//         "
//         />

//         <input
//           placeholder="Subject"
//           value={contactForm.subject}
//           onChange={(e) =>
//             setContactForm({
//               ...contactForm,
//               subject: e.target.value,
//             })
//           }
//           className="
//           w-full
//           border
//           border-slate-200
//           rounded-2xl
//           px-4
//           py-3
//         "
//         />

//         <textarea
//           rows={5}
//           placeholder="Write your medical question..."
//           value={contactForm.message}
//           onChange={(e) =>
//             setContactForm({
//               ...contactForm,
//               message: e.target.value,
//             })
//           }
//           className="
//           w-full
//           border
//           border-slate-200
//           rounded-2xl
//           px-4
//           py-3
//           resize-none
//         "
//         />

//         <div className="flex justify-end gap-3">

//           <button
//             onClick={() =>
//               setSelectedDoctor(null)
//             }
//             className="
//             px-5
//             py-3
//             rounded-2xl
//             border
//           "
//           >
//             Cancel
//           </button>

//           <button
//             onClick={sendConsultation}
//             className="
//             px-6
//             py-3
//             rounded-2xl
//             bg-gradient-to-r
//             from-cyan-500
//             to-blue-600
//             text-white
//           "
//           >
//             Send Request
//           </button>

//         </div>

//       </div>

//     </div>

//   </div>
// )}
//       {/* animations */}
//       <style>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//       `}</style>

//     </div>
//   );
// }


// // ***********************************************************
 import {
  Search,
  Mail,
  Phone,
  Calendar,
  Stethoscope,
  ArrowRight,
  HomeIcon,
  Home, ArrowLeft
} from "lucide-react";
import { useState } from "react";
 import { useNavigate } from "react-router-dom";
export default function MedicalTips() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
const [search, setSearch] = useState("");
const navigate = useNavigate();
const [contactForm, setContactForm] = useState({
  name: "",
  email: "",
  subject: "",
  message: "",
});
  const tips = [
    {
      id: 1,
      doctor: {
        name: "Ahmed Hassan",
        email: "ahmed@hospital.com",
        phone: "+963 999 123 456",
        specialty: "Cardiologist",
      },
      content:
        "Drink at least 2 liters of water every day to maintain healthy hydration and support kidney function.",
      created_at: "2026-06-04",
    },
    {
      id: 2,
      doctor: {
        name: "Sarah Ali",
        email: "sarah@hospital.com",
        phone: "+963 999 555 777",
        specialty: "Nutrition Specialist",
      },
      content:
        "Walking for 30 minutes daily can significantly improve cardiovascular health and reduce stress.",
      created_at: "2026-06-03",
    },
  ];

  const filteredTips = tips.filter((tip) => {
  const q = search.trim().toLowerCase();

  if (!q) return true;

  return (
    tip.doctor.name.toLowerCase().includes(q) ||
    tip.doctor.specialty.toLowerCase().includes(q) ||
    tip.content.toLowerCase().includes(q)
  );
});
  return (
     <div className="min-h-screen bg-slate-50 relative overflow-hidden">

    {/* Background */}
    <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-300/20 rounded-full blur-3xl" />
    <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-3xl" />

    {/* HERO */}
   {/* HERO */}
<section className="relative overflow-hidden">

  {/* Background */}
  <div  className="group
            opacity-0
            
            bg-white
            
            border
            border-slate-200
            shadow-sm
            hover:shadow-2xl
           
            transition-all
            duration-300
            overflow-hidden
          "/>

  <div className="absolute -top-32 -left-32 w-[500px] h-[300px] rounded-full bg-white/10 blur-3xl" />

  <div className="absolute -bottom-32 -right-32 w-[500px] h-[300px] rounded-full bg-cyan-300/10 blur-3xl" />

  <div className="relative max-w-6xl mx-auto px-6 py-12">

    {/* TOP BAR */}
    <div className="flex items-center justify-between mb-10">

      <div>

        <div
          className="
            inline-flex
            items-center
            gap-2
            px-4
            py-2
            rounded-full
            bg-white/10
            backdrop-blur-xl
            border
            border-blue/20
            text-blue-500
            text-sm
            mb-4
          "
        >
          <Stethoscope size={16} />
          Healthcare Center
        </div>

        <h1
          className="
            text-4xl
            md:text-4xl
            font-black
            text-blue-500
            tracking-tight
          "
        >
          Medical Tips
        </h1>

        <p
          className="
            mt-3
            text-blue-300
            max-w-2xl
            text-base
            md:text-lg
          "
        >
          Trusted medical recommendations from certified
          healthcare professionals.
        </p>

      </div>

     {/* Floating Back Home Button */}
<div className="fixed top-6 right-6 z-50">

  <button
    onClick={() => navigate("/")}
    className="
      group
      relative
      flex
      items-center
      justify-center
      w-16
      h-16
      rounded-2xl
      bg-white/80
      backdrop-blur-xl
      border
      border-blue-100
      shadow-2xl
      hover:scale-110
      hover:-translate-y-1
      transition-all
      duration-500
      overflow-hidden
    "
  >

    {/* Animated Gradient */}
    <div
      className="
        absolute
        inset-0
        opacity-0
        group-hover:opacity-100
        transition-all
        duration-500
        bg-gradient-to-br
        from-blue-400/20
        via-cyan-300/20
        to-blue-500/20
      "
    ></div>

    {/* Glow Effect */}
    <div
      className="
        absolute
        w-24
        h-24
        bg-cyan-300
        rounded-full
        blur-3xl
        opacity-0
        group-hover:opacity-30
        transition-all
        duration-700
      "
    ></div>

    {/* Pulse Dot */}
   <div className="absolute top-2 right-2 w-2 h-2">

  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 animate-ping opacity-50"></div>

  <div className="relative w-full h-full rounded-full bg-cyan-500 shadow-lg"></div>

</div>

    {/* Icon + Arrow (NEW) */}
    <div className="relative z-10 flex items-center gap-1 text-blue-700 group-hover:text-cyan-600 transition-all duration-500">

      {/* Small Arrow */}
      <ArrowLeft
        size={14}
        className="
          opacity-70
          group-hover:-translate-x-1
          transition-all
          duration-500
        "
      />

      {/* Home Icon */}
      <Home
        size={30}
        className="
          group-hover:rotate-12
          transition-all
          duration-500
        "
      />

    </div>

    {/* Tooltip */}
    <div
      className="
        absolute
        right-20
        opacity-0
        group-hover:opacity-100
        transition-all
        duration-500
        bg-blue-700
        text-white
        text-sm
        px-4
        py-2
        rounded-xl
        whitespace-nowrap
        shadow-lg
      "
    >
      Back to Home
    </div>

  </button>
</div>
    </div>

    {/* SEARCH + STATS */}
    <div
      className="
        bg-white/10
        backdrop-blur-2xl
        border
        border-white/20
        rounded-[30px]
        p-5
      "
    >

      <div className="grid lg:grid-cols-12 gap-4 items-center">

        {/* SEARCH */}
        <div className="lg:col-span-8">

          <div className="relative">

            <Search
              size={20}
              className="
                absolute
                left-5
                top-1/2
                -translate-y-1/2
                text-cyan-800
              "
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search doctor, specialty or medical tip..."
              className="
                w-full
                pl-14
                pr-5
                py-4
                rounded-2xl
                bg-white
                border
                border-blue-400
                outline-none
                shadow-lg
                focus:ring-4
                focus:ring-cyan-100
              "
            />

          </div>

        </div>

        {/* TOTAL TIPS */}
        <div className="lg:col-span-2">

          <div
            className="
               bg-blue-100
              border
              border-blue-500
              rounded-2xl
              p-4
              text-center
            "
          >
            <p className="text-blue-500 text-sm">
              Medical Tips
            </p>

            <h2 className="text-3xl font-bold text-blue-300">
              {filteredTips.length}
            </h2>

          </div>

        </div>

        {/* DOCTORS */}
        <div className="lg:col-span-2">

          <div
            className="
              bg-blue-100
              border
              border-blue-500
              
              rounded-2xl
              p-4
              text-center
            "
          >
            <p className="text-blue-500 text-sm">
              Doctors
            </p>

            <h2 className="text-3xl font-bold text-blue-300">
              {tips.length}
            </h2>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

    {/* SEARCH CARD */}
   

    {/* TIPS */}
    <div className="
      max-w-6xl
      mx-auto
      px-6
      py-10
      space-y-5
    ">

      {filteredTips.map((tip, i) => (
        <div
          key={tip.id}
          className="
            group
            opacity-0
            animate-[fadeInUp_0.6s_ease_forwards]
            bg-white
            rounded-[30px]
            border
            border-slate-200
            shadow-sm
            hover:shadow-2xl
            hover:-translate-y-1
            transition-all
            duration-300
            overflow-hidden
          "
          style={{ animationDelay: `${i * 120}ms` }}
        >

          <div className="h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600" />

          <div className="p-6">

            {/* Header */}
            <div className="flex items-start gap-4">

              <div className="relative">

                <div className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-gradient-to-br
                  from-cyan-500
                  via-blue-500
                  to-indigo-600
                  flex
                  items-center
                  justify-center
                  text-white
                  font-bold
                  shadow-lg
                ">
                  {tip.doctor.name.charAt(0)}
                </div>

                <div className="
                  absolute
                  bottom-0
                  right-0
                  w-4
                  h-4
                  rounded-full
                  bg-green-500
                  border-2
                  border-white
                " />

              </div>

              <div className="flex-1">

                <div className="flex flex-wrap items-center gap-2">

                  <h2 className="font-bold text-lg text-slate-900">
                    Dr. {tip.doctor.name}
                  </h2>

                  <span className="
                    px-2.5
                    py-1
                    rounded-full
                    bg-green-100
                    text-green-700
                    text-xs
                  ">
                    Verified
                  </span>

                  <span className="
                    px-2.5
                    py-1
                    rounded-full
                    bg-blue-50
                    text-blue-700
                    text-xs
                  ">
                    🩺 {tip.doctor.specialty}
                  </span>

                </div>

                <div className="
                  flex
                  flex-wrap
                  gap-4
                  mt-2
                  text-sm
                  text-slate-500
                ">
                  <div className="flex items-center gap-1">
                    <Mail size={14} />
                    {tip.doctor.email}
                  </div>

                  <div className="flex items-center gap-1">
                    <Phone size={14} />
                    {tip.doctor.phone}
                  </div>

                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {new Date(tip.created_at).toLocaleDateString()}
                  </div>
                </div>

              </div>

            </div>

            {/* Content */}
            <div className="
              mt-5
              bg-slate-50
              rounded-2xl
              border
              border-slate-100
              p-5
            ">
              <p className="text-slate-700 leading-7">
                {tip.content}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-5 flex gap-3">

              <button
                onClick={() => setSelectedDoctor(tip.doctor)}
                className="
                  flex
                  items-center
                  gap-2
                  px-5
                  py-3
                  rounded-xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  text-white
                  shadow-md
                  hover:scale-105
                  transition
                "
              >
                <Mail size={15} />
                Contact Doctor
                <ArrowRight size={14} />
              </button>

              <a
                href={`tel:${tip.doctor.phone}`}
                className="
                  flex
                  items-center
                  gap-2
                  px-5
                  py-3
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  hover:bg-slate-50
                  transition
                "
              >
                <Phone size={15} />
                Call Doctor
              </a>

            </div>

          </div>

        </div>
      ))}

    </div>





      {/* EMAIL MODAL */}
     {selectedDoctor && (
  <div
    className="
    fixed
    inset-0
    z-50
    flex
    items-center
    justify-center
    bg-black/40
    backdrop-blur-md
  "
  >

    <div
      className="
      w-[650px]
      bg-white
      rounded-[32px]
      shadow-2xl
      overflow-hidden
      animate-[fadeIn_0.3s_ease]
    "
    >

      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-6">

        <h2 className="text-2xl font-bold text-white">
          Contact Dr. {selectedDoctor.name}
        </h2>

        <p className="text-blue-100 mt-1">
          Send your consultation request
        </p>

      </div>

      <div className="p-6 space-y-4">

        <input
          placeholder="Your Full Name"
          value={contactForm.name}
          onChange={(e) =>
            setContactForm({
              ...contactForm,
              name: e.target.value,
            })
          }
          className="
          w-full
          border
          border-slate-200
          rounded-2xl
          px-4
          py-3
        "
        />

        <input
          placeholder="Your Email"
          value={contactForm.email}
          onChange={(e) =>
            setContactForm({
              ...contactForm,
              email: e.target.value,
            })
          }
          className="
          w-full
          border
          border-slate-200
          rounded-2xl
          px-4
          py-3
        "
        />

        <input
          placeholder="Subject"
          value={contactForm.subject}
          onChange={(e) =>
            setContactForm({
              ...contactForm,
              subject: e.target.value,
            })
          }
          className="
          w-full
          border
          border-slate-200
          rounded-2xl
          px-4
          py-3
        "
        />

        <textarea
          rows={5}
          placeholder="Write your medical question..."
          value={contactForm.message}
          onChange={(e) =>
            setContactForm({
              ...contactForm,
              message: e.target.value,
            })
          }
          className="
          w-full
          border
          border-slate-200
          rounded-2xl
          px-4
          py-3
          resize-none
        "
        />

        <div className="flex justify-end gap-3">

          <button
            onClick={() =>
              setSelectedDoctor(null)
            }
            className="
            px-5
            py-3
            rounded-2xl
            border
          "
          >
            Cancel
          </button>

          <button
            // onClick={sendConsultation}
            className="
            px-6
            py-3
            rounded-2xl
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
            text-white
          "
          >
            Send Request
          </button>

        </div>

      </div>

    </div>

  </div>
)}

      {/* animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

    </div>
  );


}


