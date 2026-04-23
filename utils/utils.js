import  jwt from "jsonwebtoken";
export const generatejwt =  (userId) =>{
    try {
        return jwt.sign({id: userId}, process.env.CLAVE, {expiresIn: '8h'});
    } catch (error) {
        throw error;
    }
}
