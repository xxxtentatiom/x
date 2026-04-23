import app from './app.js';
import { connectDb } from './config/config.js';


const startServer = async ()=>{
    const PORT = process.env.PORT || 5000;
    try {
        /* Bases de datos */
        await connectDb();
        app.listen(PORT, '0.0.0.0', ()=>{
            console.log('Servidor activo');
        });
        
    } catch (error) {
        throw error;
    }
}
startServer();