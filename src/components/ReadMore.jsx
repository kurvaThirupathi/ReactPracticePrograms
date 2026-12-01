
import React, { useState } from "react";

// function ReadMore() {
//   const [expanded, setExpanded] = useState({});

//   const data = [
//     {
//       id: 1,
//       title: "React",
//       description: "React is a JavaScript library for building user interfaces. ".repeat(30)
//     },
//     {
//       id: 2,
//       title: "JavaScript",
//       description: "JavaScript is a programming language. ".repeat(50)
//     },
//     {
//       id: 3,
//       title: "CSS",
//       description: "CSS is used to style web pages. ".repeat(40)
//     }
//   ];

//   return (
//     <div>
//       {data.map((item) => (
//         <div key={item.id}>
//           <h3>{item.title}</h3>

//           <p>
//             {
//             expanded[item.id]? item.description: item.description.slice(0, 200)
//             }

//             {item.description.length > 200 && (
//               <>
//                 {!expanded[item.id] && "..."}
//                 <button
//                   onClick={() =>
//                     setExpanded({
//                       ...expanded,
//                       [item.id]: !expanded[item.id]
//                     })
//                   }
//                 >
//                   {expanded[item.id] ? "Read Less" : "Read More"}
//                 </button>
//               </>
//             )}
//           </p>
//         </div>
//       ))}
//     </div>
//   );
// }
function ReadMoreView({text,limit=150}){
    const [isExpand,setIsExpand]=useState(false);
    const isLongText=text.length>limit;
    const displayText=isExpand?text:text.slice(0,limit);
    return (
        <div>
            <p>{displayText}
                {isLongText && !isExpand && "..."}
            </p>
            {
                isLongText && (
                    <button onClick={()=>setIsExpand(!isExpand)}>
                        {isExpand?'Read Less':'Read More'}
                    </button>
                )
            }
        </div>
    )

}

function ReadMore(){
    const desc=`Your 3000 characters of content goes here...`.repeat(40);
    return (
        <div>
            <div>Description</div>
            <ReadMoreView text={desc} limit={200} />
        </div>
    )

}

export default ReadMore;
