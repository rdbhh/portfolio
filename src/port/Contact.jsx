// src/pages/Languages.jsx
import React from "react";

const Contact = () => {
  return (
    <div className="w-full flex items-center">
      <div className="w-1/2  bg-slate-950 h-full"> 
        <div style={styles.formContainer}>
            <form>
                <div style={styles.formGroup}>
                    <label htmlFor="firstName" className="text-white">First Name</label>
                    <input type="text" id="firstName" name="firstName" required style={styles.input} />
                </div>
                <div style={styles.formGroup}>
                    <label htmlFor="lastName"  className="text-white">Last Name</label>
                    <input type="text" id="lastName" name="lastName" required style={styles.input} />
                </div>
                <div style={styles.formGroup}>
                    <label htmlFor="email"  className="text-white" >Email Address</label>
                    <input type="email" id="email" name="email" required style={styles.input} />
                </div>
                <div style={styles.formGroup}>
                    <label htmlFor="message"  className="text-white">Message</label>
                    <textarea id="message" name="message" rows="4" style={styles.textarea}></textarea>
                </div>
                <div style={styles.formGroup}>
                    <button type="submit" style={styles.button}>Submit</button>
                </div>
            </form>
        </div>

      </div>
    <div className="w-1/2 bg-slate-950">
    
    <div style={styles.body}>
     
      <div style={styles.card}>
       
        <h2 style={styles.title}>Contact Me</h2>
        <a href="mailto:redabouich@gmail.com" style={styles.link}>
         
          <img
            src="https://img.icons8.com/ios-glyphs/30/1a73e8/email.png"
            alt="Email Icon"
            style={styles.icon}
          />
          redabouich1999@gmail.com
        </a>
        <a
          href="https://www.instagram.com/rdbh._/"
          target="_blank"
          style={styles.link}
        >
         
          <img
            src="https://img.icons8.com/ios-glyphs/30/1a73e8/instagram-new.png"
            alt="Instagram Icon"
            style={styles.icon}
          />
          @rdbh._
        </a>
        <a
          href="https://wa.me/+212708053614"
          target="_blank"
          style={styles.link}
        >
         
          <img
            src="https://img.icons8.com/ios-glyphs/30/1a73e8/whatsapp.png"
            alt="WhatsApp Icon"
            style={styles.icon}
          />
          WhatsApp Me
        </a>
      </div>
    </div>
    </div>
    </div>
  );
};

const styles = {

  formContainer: {
      width: '400px',
      margin: 'auto',
      padding: '10px',
      height: 'auto',
      borderRadius: '10px',  
  },
  formGroup: {
      marginBottom: '91px', //91 for full
  },
  input: {
      display:'flex',
      justifyContent:'center',
      width: '100%',
      padding: '10px',
      border: '1px solid rgb(2 6 23)',
      borderRadius: '3px',
      backgroundColor:'#0090FF',
  },
  textarea: {
      width: '100%',
      padding: '10px',
      border: '1px solid rgb(2 6 23)',
      borderRadius: '3px',
      backgroundColor:'#a0c4ff',
  },
  button: {
      width: '100%',
      padding: '10px',
      backgroundColor: 'rgb(2 6 23)',
      color: 'white',
      border: 'none',
      borderRadius: '3px',
      cursor: 'pointer',
  },
  buttonHover: {
      backgroundColor: '#a0c4ff',
  },
//////////
    card: {
      backgroundColor: '#a0c4ff',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      padding: '20px',
      width: '400px',
      textAlign: 'center',
      margin: 'auto',
    },
    title: {
      margin: '0 0 10px',
      color: 'white',
      
    },
    link: {
      display: 'block',
      margin: '25px 0px',
      color: 'white',
      textDecoration: 'none',
    },
    icon: {
      marginRight: '8px',
      verticalAlign: 'middle',
    },
    body: {
      backgroundColor: 'rgb(2 6 23)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '92vh',
      margin: '0',
    }
  };

 
export default Contact;
