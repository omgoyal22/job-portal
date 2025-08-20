import userModel from "../models/userModel.js";

export const registerController=async(req,res,next)=>{
    try{
        const{name,email,password}=req.body

        if(!name){
            //return res.status(400).send({success:false,message:'please provide name'})
            next("name is required");
        }
        if(!email)
        {
            //return res.status(400).send({success:false,message:'please provide email'})
             next("email is required");
        }
        if(!password)
         {   //return res.status(400).send({success:false,message:'please provide password'})
                 next("password is required");
        }
         const exisitingUser=await userModel.findOne({email})
         if(exisitingUser){
            next("Email Already Register Please Login");
            // return res.status(200).send({
            //     success:false,
            //     message:'Email Already Register Please Login'
            // })
         }
         const user=await userModel.create({name,email,password});
         res.status(201).send({
            sucess:true,
            message:"User Created Successfully",
            user,
            
         });
}

    catch(error){
        // console.log(error)
        // res.status(400).send({
        //     message:'Error in register controller',
        //     success:false,
        //     error
        // })
        next(error);
    }

};