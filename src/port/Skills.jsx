
import React from 'react';
import { MdOutlineFileDownload } from "react-icons/md";
import { FaHtml5 } from "react-icons/fa";
const Skills = () => {
  return (
    <div className=' bg-slate-950'>
    <div className="  ">
      <div className="  p-6 rounded-lg shadow-lg" style={style.div}>
       <div className='flex justify-between items-center  '><h2 className="ml-36 text-white text-2xl font-bold mb-4">My Resume</h2>
        <a 
          href="cv/my_cv.pdf"
          download
          className=" mr-52 btn btn-outline bg-slate-800 text-white "
        >
           <MdOutlineFileDownload />
        </a></div>

      </div>
    </div>
    <br /><br /><br />
    {/* ICON PART */}
    <div className="w-full grid h-56 content-between grid-cols-4">
    <div className='w-1/13  bg-slate-950 h-full'> <a href="https://html.com/" target="_blank"> HTML</a></div>
    <div className='w-1/13  bg-slate-950 h-full'><a href="https://cssreference.io/" target="_blank">CSS</a></div>
    <div className='w-1/13'><a href="https://react.dev/"target="_blank">REACT</a></div>
    <div className='w-1/13'><a href="https://www.python.org/downloads/"target="_blank">PYTHON</a></div> 
    <div className='w-1/13'><a href="https://www.phpmyadmin.net/"target="_blank">PHP</a></div>
    <div className='w-1/13'><a href="https://getbootstrap.com/"target="_blank">BOOTSTRAP</a></div>
    <div className='w-1/13'><a href="https://www.javascript.com/"target="_blank">JAVASCRIPT</a></div>
    <div className='w-1/13'><a href="https://tailwindcss.com/"target="_blank">TAILWIND</a></div>
    <div className='w-1/13'><a href="https://vite.dev/"target="_blank">VITE.JS</a></div>
    <div className='w-1/13'><a href="https://www.mysql.com/downloads/"target="_blank">MYSQL</a></div>
    <div className='w-1/13'><a href="https://github.com/"target="_blank">GITHUB</a></div>
    <div className='w-1/13'><a href="https://jira.atlassian.com/" target="_blank">JIRA</a></div>
    <div className='w-1/13'><a href="https://www.scrum.org/learning-series/what-is-scrum/" target="_blank">SCRUM</a></div>
    </div>
    </div>
  );
};
const style = {
div : {
 
  background : '#a0c4ff',
}


};
export default Skills;


