const nodemailer =require('nodemailer');


    const transporter = nodemailer.createTransport({
        host:process.env.SMTP_HOST,
        port:process.env.SMTP_PORT,
        secure:false,
        auth:{
            user:process.env.SMTP_USER,
            pass:process.env.SMTP_PASS,
        }
      
    });
      const sendEmail=async(to,subject,otp)=>{
        const mailOption ={
        from:process.env.SMTP_FROM,
        to,
        subject,
        html:`
        <p>Your OTP is:</p>
        <h1>${otp}</h1>
        `,
        
      };
    try {
        await transporter.sendMail(mailOption);
        console.log("Email send successfully!");
        
    } catch (error) {
        console.error("error sending email",error);
        // throw new InternalServerErrorEroor
        
        
    }
      };
    
module.exports ={sendEmail}