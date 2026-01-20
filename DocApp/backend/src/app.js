import express from "express"
import dotenv from "dotenv"
import cors from "cors"
dotenv.config({ quiet: true });
import contactRoutes from './routes/contact.js';
import appointmentRoutes from './routes/bookAppointment.js';

const app=express()
const PORT=process.env.PORT||4000;

app.use(express.json());
app.use(
	cors({
		origin:process.env.FRONTEND_URL,
		methods: ["GET", "POST","PATCH", "PUT", "DELETE", "OPTIONS"],
    	credentials: true,
	})
)
app.use('/api/contact', contactRoutes);
app.use('/api/appointment', appointmentRoutes);


app.listen(PORT,()=>{
        console.log(`App is listening on Port no. ${PORT}`)
})