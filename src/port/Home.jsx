import React from "react";
//import portfolio from  "./portfolio.png"
import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <div className="w-full flex items-center p-6 h-screen  bg-slate-950">
      <div className="w-1/2 text-white">
        <span className=" ">
          <h2 className=" ml-12 text-6xl ">Hi, <span style={styles.rd}>I'm Reda</span> </h2> <br />
          <p className="ml-12 text-3xl ">
            A fullstack devlopper. <br /> I'm always trying to bring real ideas/values and 
           define problems with my codes.
          </p><br /><br />
        </span>
      </div>
      <div className=" text-white  ">
       
          <img src={33}  alt="errror" className="ml-20 h-[550px]"/>
       
      </div>
    </div>
  );
};
const styles = {
  rd: { color: '#a0c4ff'}
}
export default Home;
