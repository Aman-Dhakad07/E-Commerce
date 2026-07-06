const bcrypt = require("bcrypt");    
const USERMODEL = require("../models/userModel");
const jwt = require("jsonwebtoken")


// ----------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>   FOR USER     <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<--------------------------------------
//Create User
exports.createUser  = async(req,res)=>{
    try{
        const {name,email,password, phone,role} = req.body;
        
        const existingUser = await USERMODEL.findOne({email});

        if(existingUser){
            return res.status(400).json("User with this email already exists")
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = await USERMODEL.create({
            name,
            email,
            password:hashedPassword,
            phone,
            role:role || "user"
        })
        res.status(201).json({MSSG:"USESR CREATED SUCCECCFULLY"});

    }catch(error){
        res.status(500).json({MSSG:"Error while creating a user : "+error.message})
    };
    
}

//Login User
exports.login = async(req,res)=>{
   try {

        const { email, password } = req.body;

        const user = await USERMODEL.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: 'Invalid Credentials'
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: 'Invalid Credentials'
            });
        }

        const token = jwt.sign(
            {
                id: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '7d'
            }
        );

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


//get user profile
exports.getUserProfile = async (req, res) => {
    try {
        const user = await USERMODEL.findById(req.user.id).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


//update  User profile
exports.updateUserProfile  = async(req,res)=>{
    try{
            // console.log("req.body:", req.body);

        const{password,role, ...safeFields} = req.body;

        const user = await USERMODEL.findByIdAndUpdate(
            req.user.id,
            safeFields,
            {new: true}
        ).select('-password')

        res.json(user);
    }catch(error){
        res.status(500).json({message:error.message});
    }
}


//Change Password
exports.changePassword = async(req,res) => {
    try{
        const{currentPassword, newPassword} = req.body;

         //first login then this api will work, bcz it will get id of user
        const user = await USERMODEL.findById(req.user.id);
        const isMatch  = await bcrypt.compare(currentPassword,user.password);

        if(!isMatch){
            return res.status(400).json({message:"Current password is incorrect"})
        }

        user.password =await bcrypt.hash(newPassword,10);
        await user.save();
    
        res.json({ message: 'Password changed successfully' });



    }catch(error){
        res.status(500).json({message:error.message});
    }
}


// ----------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>   ADMIN ONLY    <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<--------------------------------------



//GET ALL USERS only admin
exports.getallUsers = async(req,res)=> {
    try{
        const users = await USERMODEL.find();
        res.status(200).json(users);
    }catch(error){
        res.status(500).json("Error in fetching all the users")
        console.log(error.message)
    }
}


//Get user by id
exports.getuserbyId = async(req,res)=> {
    try{
        const user = await USERMODEL.findById(req.params.id);
        if(!user){
            return res.status(404).json({
                message:"user Not found"
            });
        }
         res.status(200).json({
            message: "User fetched successfully",
            user
        });


    }catch(error){
        res.status(500).json({MSSG:"Error in fetching user"})
        console.log(error);
        }
}


//update user by id
exports.updateUserById = async (req,res)=> {
    try{
        const{password,role, ...safeFields } = req.body;

        const updatedUser  = await USERMODEL.findByIdAndUpdate(
            req.params.id,
            safeFields,
            {new :true}
        ).select('-password');
        
          if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'User updated', user: updatedUser });
    }catch(error){
        res.status(500).json({MSSG:"Error in updating user"})
        console.log(error.message);
        }
}

//Delete user by id
exports.deleteUserbyId = async(req,res)=> {
    try{
        const deleteUser = await USERMODEL.findByIdAndDelete(req.params.id);

        if(!deleteUser){
           return res.status(404).json({message:'User not found to delete'})
        }
        res.status(200).json({ message: 'User deleted successfully' });

    }catch(error){
        res.status(500).json({message:'Error deleting user '+error.message});
    }
}

//Activate a user  by Id
exports.activateUserById = async(req,res)=>{
    try{
        const activateUser = await USERMODEL.findById(req.params.id,{status:'active'},{new :true});

        if(!activateUser){
            return res.status(404).json({message:'User not found'})
        }
        res.status(200).json({message:'user activated successfully ',user:activateUser})
    }catch(error){
        res.status(500).json({
            message:'Error in activating the user '+error.message
        })
    }
}

// Deactivate a user by ID
exports.deactivateUserById = async (req, res) => {
    try {
        const deactivatedUser = await USERMODEL.findByIdAndUpdate(
            req.params.id, 
            { status: 'inactive' },
             { new: true });

        if (!deactivatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deactivated successfully', user: deactivatedUser });
    } catch (error) {
        res.status(500).json({ message: 'Error deactivating user', error: error.message });
    }
};

