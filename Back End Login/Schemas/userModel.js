import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    Fname: String,
    Lname: String,
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    }
});

export default mongoose.model('Users', userSchema);
