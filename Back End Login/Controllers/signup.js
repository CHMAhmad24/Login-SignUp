import Users from '../Schemas/userModel.js';

export const signup = async (req, res) => {
    try {
        const { email } = req.body;
        const existingUser = await Users.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }
        const user = await Users.create(req.body);
        res.status(201).json({ success: true, user });
    } catch (err) {
        console.error('Signup Error:', err);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};
