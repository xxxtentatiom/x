import {User} from '../model/model.js';
import bcrypt from 'bcrypt';
import {generatejwt} from '../utils/utils.js';



export const register = async ({name, email, password}) =>{
    try {
        const user = await User.findOne({email});
        if(user) throw new Error('Email en uso');

        const salt = await bcrypt.genSalt(10);

        const hashPassword = await bcrypt.hash(password, salt);

        const newUser = new User({name, email, password: hashPassword});

        return newUser.save();
    } catch (error) {
        throw error;
    }
}


export const login = async ({name, email, password}) =>{
    try {
        const loginUser = await User.findOne({email});
        if(!loginUser) {throw new Error('Usuario no registrado')};

        const isMatch = await bcrypt.compare(password, loginUser.password);
        if(!isMatch) {throw new Error('Credenciales invalidas')};

        
       const token = generatejwt(loginUser._id);
       return {loginUser, token};
    } catch (error) {
        throw error;
    }
}
