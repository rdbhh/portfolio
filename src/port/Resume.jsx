
import React from 'react';
import { MdOutlineFileDownload } from "react-icons/md";
const Resume = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-950">
      <div className=" p-6 rounded-lg shadow-lg" style={style.div}>
        <h2 className=" text-white text-2xl font-bold mb-4">My Resume</h2>
        <iframe
          src="cv/my_cv.pdf"
          className="w-full h-[43vh]  border-2 border-gray-300"
          title="Resume"
         
        />
        <a
          href="cv/my_cv.pdf"
          download
          className="mt-4 btn btn-outline bg-slate-800 text-white px-4 py-2"
        >
           <MdOutlineFileDownload />
        </a>
      </div>
    </div>
  );
};
const style = {
div : {
  background : '#a0c4ff'
}
};
export default Resume;


